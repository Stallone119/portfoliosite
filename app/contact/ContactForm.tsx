"use client";

import { useRef, useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";
type EmailStatus = "idle" | "checking" | "valid" | "invalid";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");
  const [emailError, setEmailError] = useState("");
  const lastCheckedEmail = useRef("");

  async function verifyEmail(email: string): Promise<boolean> {
    if (!email) return false;

    // Avoid re-checking an email we've already verified successfully.
    if (email === lastCheckedEmail.current && emailStatus === "valid") {
      return true;
    }

    setEmailStatus("checking");
    setEmailError("");

    try {
      const res = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.valid) {
        setEmailStatus("valid");
        lastCheckedEmail.current = email;
        return true;
      }

      setEmailStatus("invalid");
      setEmailError(data.reason || "Please enter a valid, registered email address.");
      return false;
    } catch {
      // If our verification service itself fails, don't block the user.
      setEmailStatus("valid");
      lastCheckedEmail.current = email;
      return true;
    }
  }

  function handleEmailBlur(e: React.FocusEvent<HTMLInputElement>) {
    const email = e.currentTarget.value.trim();
    if (email) verifyEmail(email);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();

    const isValidEmail = await verifyEmail(email);
    if (!isValidEmail) {
      setStatus("error");
      setErrorMessage(emailError || "Please enter a valid, registered email address before sending.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("https://formspree.io/f/xaqrvgqp", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setEmailStatus("idle");
      lastCheckedEmail.current = "";
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again or email me directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-base space-y-5 p-6 md:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-primary">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-xl border border-light bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-primary">
            Email <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              required
              onBlur={handleEmailBlur}
              onChange={() => {
                if (emailStatus !== "idle") setEmailStatus("idle");
                if (emailError) setEmailError("");
              }}
              aria-invalid={emailStatus === "invalid"}
              aria-describedby={emailStatus === "invalid" ? "email-error" : undefined}
              className="w-full rounded-xl border border-light bg-background px-4 py-3 pr-10 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              placeholder="you@example.com"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              {emailStatus === "checking" && (
                <Loader2 size={18} className="animate-spin text-secondary" />
              )}
              {emailStatus === "valid" && <CheckCircle2 size={18} className="text-green-600" />}
              {emailStatus === "invalid" && <AlertCircle size={18} className="text-red-500" />}
            </span>
          </div>
          {emailStatus === "invalid" && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {emailError}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="mb-1.5 block text-sm font-semibold text-primary">
          Project Type
        </label>
        <select
          id="projectType"
          name="projectType"
          className="w-full rounded-xl border border-light bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          defaultValue=""
        >
          <option value="" disabled>Select an option</option>
          <option value="Web Development">Web Development</option>
          <option value="Machine Learning">Machine Learning</option>
          <option value="Digital Strategy">Digital Strategy</option>
          <option value="Training/Workshop">Training / Workshop</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-primary">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className="w-full rounded-xl border border-light bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          placeholder="What's this about?"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-primary">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-xl border border-light bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          placeholder="Tell me a bit about your project..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading" || emailStatus === "checking"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
        {status !== "loading" && <Send size={18} />}
      </button>

      {status === "success" && (
        <div role="status" className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle2 size={18} /> Thanks for reaching out! I&apos;ll get back to you within 1–2 business days.
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} /> {errorMessage}
        </div>
      )}
    </form>
  );
}
