import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <FeaturesSection />
    </>
  );
}

function FeaturesSection() {
  const t = useTranslations("home");

  const features = [
    { title: t("feature1Title"), description: t("feature1Description"), icon: "🥩" },
    { title: t("feature2Title"), description: t("feature2Description"), icon: "👨‍🍳" },
    { title: t("feature3Title"), description: t("feature3Description"), icon: "✨" },
  ];

  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center text-3xl font-bold text-amber-950 dark:text-amber-50">
          {t("featuresTitle")}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-amber-200/50 bg-amber-50/50 p-8 text-center transition-shadow hover:shadow-lg dark:border-amber-800/20 dark:bg-amber-950/20"
            >
              <div className="mb-4 text-4xl">{feature.icon}</div>
              <h3 className="mb-3 text-lg font-semibold text-amber-900 dark:text-amber-100">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
