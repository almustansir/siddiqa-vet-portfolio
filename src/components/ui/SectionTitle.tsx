interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  const alignment =
    align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-3xl text-left";

  return (
    <div className={`${alignment} mb-16`}>
      {eyebrow && (
        <span className="font-semibold uppercase tracking-[0.3em] text-emerald-700">
          {eyebrow}
        </span>
      )}

      <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg leading-8 text-gray-600">{description}</p>
      )}
    </div>
  );
}
