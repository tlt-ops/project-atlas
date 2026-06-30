import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ChapterHeader({
  index,
  label,
  title,
  subtitle,
  align = "left"
}: {
  index?: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <AnimatedSection className={align === "center" ? "mx-auto mb-12 max-w-4xl text-center" : "mb-12"} variant="fade">
      <p className={align === "center" ? "eyebrow mb-5 justify-center" : "eyebrow mb-5"}>
        {index ? `${index} / ${label}` : label}
      </p>
      <h2 className={align === "center" ? "chapter-title mx-auto" : "chapter-title"}>{title}</h2>
      {subtitle ? <p className={align === "center" ? "section-copy mx-auto mt-6" : "section-copy mt-6"}>{subtitle}</p> : null}
    </AnimatedSection>
  );
}
