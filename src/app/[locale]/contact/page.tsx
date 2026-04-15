import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ContactContent />;
}

function ContactContent() {
  const t = useTranslations("contact");

  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-amber-950 dark:text-amber-50">
            {t("title")}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-8">
            <InfoBlock label={t("addressLabel")} value={t("address")} icon="📍" />
            <InfoBlock label={t("hoursLabel")} value={t("hours")} icon="🕐" />
            <InfoBlock label={t("phoneLabel")} value={t("phone")} icon="📞" />
            <InfoBlock label={t("emailLabel")} value={t("email")} icon="✉️" />

            {/* Map placeholder */}
            <div className="flex h-48 items-center justify-center rounded-2xl border border-amber-200/50 bg-gradient-to-br from-amber-100 to-orange-100 dark:border-amber-800/20 dark:from-amber-950/30 dark:to-orange-950/20">
              <span className="text-sm text-amber-700/60 dark:text-amber-400/60">
                Map placeholder
              </span>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-amber-200/50 bg-amber-50/50 p-8 dark:border-amber-800/20 dark:bg-amber-950/20">
            <h2 className="mb-6 text-xl font-semibold text-amber-900 dark:text-amber-100">
              {t("formTitle")}
            </h2>
            <form className="space-y-5">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t("nameField")}
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-amber-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-amber-800/30 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t("emailField")}
                </label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-amber-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-amber-800/30 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t("messageField")}
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg border border-amber-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-amber-800/30 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 items-center rounded-full bg-amber-700 px-8 text-sm font-semibold text-white transition-colors hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-700"
              >
                {t("submit")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex gap-4">
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">{label}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{value}</p>
      </div>
    </div>
  );
}
