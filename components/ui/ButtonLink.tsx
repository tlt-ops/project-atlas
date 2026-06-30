import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "arrow" | "download" | "none";
  download?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", icon = "arrow", download, className }: ButtonLinkProps) {
  const Icon = icon === "download" ? Download : icon === "arrow" ? ArrowRight : null;
  return (
    <Link
      className={cn(
        "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition",
        variant === "primary" && "bg-[var(--foreground)] text-[var(--background)] hover:opacity-90",
        variant === "secondary" && "border border-[var(--border)] bg-[var(--panel)] text-[var(--foreground)] backdrop-blur hover:border-[var(--accent)]",
        variant === "ghost" && "text-[var(--muted-strong)] hover:text-[var(--foreground)]",
        className
      )}
      download={download}
      href={href}
    >
      {children}
      {Icon ? <Icon aria-hidden size={17} /> : null}
    </Link>
  );
}
