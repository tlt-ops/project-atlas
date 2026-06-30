import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="page-hero">
      <div className={align === "center" ? "container text-center" : "container"}>
        <AnimatedSection variant="slide">
          <p className={align === "center" ? "eyebrow mb-6 justify-center" : "eyebrow mb-6"}>{eyebrow}</p>
          <h1 className={align === "center" ? "page-title mx-auto" : "page-title"}>{title}</h1>
          <p className={align === "center" ? "section-copy mx-auto mt-7" : "section-copy mt-7"}>{subtitle}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </AnimatedSection>
      </div>
    </section>
  );
}
