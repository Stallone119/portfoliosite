interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center mx-auto max-w-2xl" : "text-left"}`}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-light px-4 py-1 text-sm font-semibold tracking-wide text-secondary">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-primary">{title}</h2>
      {description && (
        <p className="mt-4 text-lg text-foreground/70">{description}</p>
      )}
    </div>
  );
}
