import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 px-6 text-center dark:from-zinc-950 dark:via-amber-950/20 dark:to-zinc-950">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-amber-400 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-orange-400 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <p className="mb-4 text-lg font-medium tracking-widest text-amber-700 uppercase dark:text-amber-400">
          {t("subtitle")}
        </p>
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-amber-950 sm:text-7xl dark:text-amber-50">
          {t("title")}
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t("description")}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href={`/${locale}/menu`}
            className="inline-flex h-12 items-center rounded-full bg-amber-700 px-8 text-sm font-semibold text-white transition-colors hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-700"
          >
            {t("cta")}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex h-12 items-center rounded-full border border-amber-700/30 px-8 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-400/30 dark:text-amber-200 dark:hover:bg-amber-950"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
