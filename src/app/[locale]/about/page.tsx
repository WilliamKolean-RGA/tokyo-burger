import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations("about");

  const values = [
    { title: t("value1Title"), description: t("value1Description"), icon: "💎" },
    { title: t("value2Title"), description: t("value2Description"), icon: "🌱" },
    { title: t("value3Title"), description: t("value3Description"), icon: "🚀" },
  ];

  return (
    <>
      {/* Story section */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 px-6 py-24 dark:from-zinc-950 dark:to-amber-950/10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 text-4xl font-bold text-amber-950 dark:text-amber-50">
            {t("title")}
          </h1>
          <p className="mb-12 text-lg text-amber-700 dark:text-amber-400">
            {t("subtitle")}
          </p>
          <div className="space-y-6 text-left text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>{t("story1")}</p>
            <p>{t("story2")}</p>
            <p>{t("story3")}</p>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="bg-white px-6 py-24 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-16 text-center text-3xl font-bold text-amber-950 dark:text-amber-50">
            {t("valuesTitle")}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-amber-200/50 p-8 text-center dark:border-amber-800/20"
              >
                <div className="mb-4 text-4xl">{value.icon}</div>
                <h3 className="mb-3 text-lg font-semibold text-amber-900 dark:text-amber-100">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
