import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns";

export const runtime = "nodejs";

const resolveMx = (hostname: string) =>
  new Promise<dns.MxRecord[]>((resolve, reject) => {
    dns.resolveMx(hostname, (err, addresses) => {
      if (err) reject(err);
      else resolve(addresses);
    });
  });

const resolveA = (hostname: string) =>
  new Promise<string[]>((resolve, reject) => {
    dns.resolve4(hostname, (err, addresses) => {
      if (err) reject(err);
      else resolve(addresses);
    });
  });

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (typeof email !== "string" || !EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { valid: false, reason: "This doesn't look like a valid email address." },
        { status: 200 }
      );
    }

    const domain = email.split("@")[1]?.toLowerCase();
    if (!domain) {
      return NextResponse.json(
        { valid: false, reason: "This doesn't look like a valid email address." },
        { status: 200 }
      );
    }

    // A domain that can actually receive mail will have MX records (or,
    // failing that, at least an A record it can fall back to for delivery).
    // This confirms the domain is real and mail-configured — e.g. catching
    // typos like "gnail.com" — without attempting an SMTP mailbox handshake,
    // which most mail providers block from serverless environments anyway.
    try {
      const mxRecords = await resolveMx(domain);
      if (mxRecords && mxRecords.length > 0) {
        return NextResponse.json({ valid: true });
      }
    } catch {
      // fall through to A record check
    }

    try {
      const aRecords = await resolveA(domain);
      if (aRecords && aRecords.length > 0) {
        return NextResponse.json({ valid: true });
      }
    } catch {
      // no A records either
    }

    return NextResponse.json({
      valid: false,
      reason: "This email domain doesn't appear to be able to receive mail. Please double-check it.",
    });
  } catch (error) {
    console.error("Email verification error:", error);
    // Fail open: if verification itself errors out, don't block the user.
    return NextResponse.json({ valid: true, unverified: true });
  }
}
