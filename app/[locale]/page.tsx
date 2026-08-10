import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 px-6 py-16">
      <div className="space-y-3">
        <p className="font-medium text-amber-700">{t("eyebrow")}</p>
        <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          {t("description")}
        </p>
      </div>
      <Link
        className="w-fit rounded-lg bg-slate-900 px-5 py-3 font-medium text-white"
        href="/patterns/smoke"
      >
        {t("mdxLink")}
      </Link>
    </main>
  );
}
