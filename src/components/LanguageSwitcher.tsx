"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: string) {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  }

  return (
    <button
      onClick={() => switchLocale(locale === "ja" ? "en" : "ja")}
      className="rounded-full border border-amber-600/30 bg-amber-50 px-3 py-1 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-400/30 dark:bg-amber-950 dark:text-amber-200 dark:hover:bg-amber-900"
    >
      {locale === "ja" ? "EN" : "日本語"}
    </button>
  );
}
