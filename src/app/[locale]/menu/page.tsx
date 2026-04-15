import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

const menuKeys = ["classic", "teriyaki", "shiitake", "yuzu", "matcha", "fries"] as const;

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <MenuContent />;
}

function MenuContent() {
  const t = useTranslations("menu");

  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-amber-950 dark:text-amber-50">
            {t("title")}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuKeys.map((key) => (
            <div
              key={key}
              className="group overflow-hidden rounded-2xl border border-amber-200/50 bg-gradient-to-br from-amber-50 to-orange-50 transition-all hover:shadow-xl dark:border-amber-800/20 dark:from-zinc-900 dark:to-amber-950/30"
            >
              {/* Placeholder image area */}
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-amber-200 to-orange-200 text-6xl transition-transform group-hover:scale-105 dark:from-amber-900/40 dark:to-orange-900/40">
                {key === "matcha" ? "🍵" : key === "fries" ? "🍟" : "🍔"}
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100">
                    {t(`items.${key}.name`)}
                  </h3>
                  <span className="text-lg font-bold text-amber-700 dark:text-amber-400">
                    {t(`items.${key}.price`)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(`items.${key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
