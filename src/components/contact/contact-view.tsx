"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AtSign, Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SITE } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";

const SiteMap = dynamic(() => import("@/components/shared/map"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full min-h-[320px] items-center justify-center bg-surface-elevated text-sm text-muted"
      aria-label="Loading map"
    >
      Loading map...
    </div>
  ),
});

type FormErrors = {
  name?: string;
  message?: string;
};

export function ContactView() {
  const { t, lang } = useLang();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const waDisplay = SITE.phone;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = lang === "id" ? "Nama wajib diisi." : "Name is required.";
    } else if (name.trim().length > 80) {
      nextErrors.name =
        lang === "id" ? "Nama terlalu panjang." : "Name is too long.";
    }
    if (!message.trim()) {
      nextErrors.message = lang === "id" ? "Pesan wajib diisi." : "Message is required.";
    } else if (message.trim().length > 1000) {
      nextErrors.message =
        lang === "id" ? "Pesan terlalu panjang." : "Message is too long.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text =
      lang === "id"
        ? [
            `Halo Admin ${SITE.name}, saya ingin bertanya.`,
            "",
            `Nama: ${name.trim()}`,
            `Pesan / minat program: ${message.trim()}`,
          ].join("\n")
        : [
            `Hello ${SITE.name} admin, I have a question.`,
            "",
            `Name: ${name.trim()}`,
            `Message / program interest: ${message.trim()}`,
          ].join("\n");

    window.open(buildWaLink(text), "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const labelClass = "block text-xs font-bold uppercase tracking-[0.14em] text-muted";

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.contact")}
            title={t("contact.title")}
            subtitle={t("contact.subtitle")}
            titleAs="h1"
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full rounded-md border border-border bg-surface p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  {t("contact.info")}
                </p>
                <h2 className="mt-3 font-display text-2xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-3xl">
                  {SITE.name}
                </h2>

                <ul className="mt-8 space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                        {t("contact.address")}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                        {SITE.address[lang]}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                        WhatsApp
                      </p>
                      <a
                        href={buildWaLink(
                          lang === "id"
                            ? `Halo Admin ${SITE.name}, saya ingin bertanya tentang program dan jadwal.`
                            : `Hello ${SITE.name} admin, I would like to ask about programs and schedule.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm leading-relaxed text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        {waDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
                      <AtSign className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                        Instagram
                      </p>
                      <a
                        href={SITE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm leading-relaxed text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        {SITE.instagramHandle}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                        {t("contact.hours")}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                        {t("contact.hoursDetail")}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWaLink(
                      lang === "id"
                        ? `Halo Admin ${SITE.name}, saya ingin bertanya.`
                        : `Hello ${SITE.name} admin, I have a question.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t("action.chatAdmin")}</span>
                  </a>
                  <a
                    href={SITE.map.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{t("contact.googleMaps")}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-md border border-border bg-surface p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  {t("contact.sendMessage")}
                </p>
                <h2 className="mt-3 font-display text-2xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-3xl">
                  {lang === "id" ? "Kirim Pesan via WhatsApp" : "Send a WhatsApp Message"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {lang === "id"
                    ? "Tulis pertanyaan atau minat program Anda. Kami akan buka WhatsApp dengan pesan yang sudah disiapkan."
                    : "Write your question or program interest. We'll open WhatsApp with a prepared message."}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className={labelClass}>
                      {t("trial.form.name")} <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("trial.form.placeholder.name")}
                      className={cn(inputClass, errors.name && "border-primary/60")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-primary" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className={labelClass}>
                      {t("contact.form.message")} <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      maxLength={1000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t("contact.form.placeholder.message")}
                      className={cn(inputClass, "min-h-[140px] resize-y", errors.message && "border-primary/60")}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-primary" role="alert">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === "id" ? "Kirim ke WhatsApp" : "Send to WhatsApp"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
                {t("footer.location")}
              </p>
              <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl">
                {lang === "id" ? "Lokasi Gym Sidoarjo" : "Sidoarjo Gym Location"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {lang === "id"
                  ? "Kami berada di Sidoarjo. Gunakan peta atau tombol Google Maps untuk arah perjalanan."
                  : "We're located in Sidoarjo. Use the map or the Google Maps button for directions."}
              </p>
            </div>
            <a
              href={SITE.map.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{t("contact.googleMaps")}</span>
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-md border border-border bg-background">
            <SiteMap />
          </div>
          <p className="mt-3 text-xs text-muted">
            {lang === "id"
              ? "Peta dan rute menggunakan data OpenStreetMap (routing Valhalla: mobil & sepeda motor). Estimasi waktu belum memperhitungkan traffic. Koordinat dapat dikonfirmasi lewat admin."
              : "The map and route use OpenStreetMap data (Valhalla routing: car & motorcycle). Time estimates do not account for live traffic. Coordinates can be confirmed with our admin."}
          </p>
        </div>
      </section>
    </>
  );
}
