import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-amber-200/50 bg-amber-950 dark:border-amber-800/30">
      <div className="mx-auto max-w-6xl px-6 py-8 text-center">
        <p className="text-sm text-amber-200/70">{t("tagline")}</p>
        <p className="mt-2 text-xs text-amber-200/40">{t("copyright")}</p>
      </div>
    </footer>
  );
}
