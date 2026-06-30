import type { Metadata } from "next";
import { BriefcaseBusiness, Code2, Mail, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PageHero } from "@/components/sections/PageHero";
import { contactContent, getContactValue } from "@/content/contact";
import type { ContactMethodType } from "@/content/types";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale, t } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const contactIcons: Record<ContactMethodType, typeof Mail> = {
  email: Mail,
  phone: Phone,
  github: Code2,
  linkedin: BriefcaseBusiness,
  website: Code2
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("contact", ensureLocale(locale));
}

export default async function ContactPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);

  return (
    <div className="route-panel">
      <PageHero
        eyebrow={t(contactContent.hero.eyebrow, locale)}
        title={t(contactContent.hero.title, locale)}
        subtitle={t(contactContent.hero.subtitle, locale)}
      />

      <section className="section-tight pt-0">
        <div className="container grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-4">
            {contactContent.methods.map((method, index) => {
              const Icon = contactIcons[method.type];
              return (
                <AnimatedSection className="case-panel p-5" delay={index * 0.04} key={method.id} variant="slide">
                  <Icon aria-hidden className="text-[var(--accent)]" size={22} />
                  <p className="mt-4 text-sm font-bold text-[var(--accent-2)]">{t(method.label, locale)}</p>
                  <p className="mt-2 break-words text-base text-[var(--muted-strong)]">{getContactValue(method.value, locale)}</p>
                </AnimatedSection>
              );
            })}
            <AnimatedSection className="quote-insight" variant="fade">
              {t(contactContent.privacyNote, locale)}
            </AnimatedSection>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>
    </div>
  );
}
