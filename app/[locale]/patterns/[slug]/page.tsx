import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SmokeContent from "@/content/smoke.mdx";
import { isLocale, locales } from "@/i18n/config";

const smokeSlug = "smoke";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale, slug: smokeSlug }));
}

export const dynamicParams = false;

export default async function PatternPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale) || slug !== smokeSlug) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main className="prose mx-auto min-h-screen max-w-3xl px-6 py-16">
      <SmokeContent />
    </main>
  );
}
