import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("mb-10", align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <p className={cn("eyebrow mb-4", align === "center" && "justify-center")}>{eyebrow}</p> : null}
      <h2 className="text-balance text-3xl font-semibold leading-tight text-[var(--foreground)] sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-5 max-w-3xl text-pretty text-base leading-8 text-[var(--muted)] sm:text-lg">{subtitle}</p> : null}
    </div>
  );
}
