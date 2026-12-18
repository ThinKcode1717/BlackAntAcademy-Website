"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, Shield, Sparkles, Users } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { PROGRAMS } from "@/content/programs";
import { SITE } from "@/content/site";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  phone: string;
  program: string;
  schedule: string;
  notes: string;
};

function buildSchema(lang: "id" | "en") {
  const required = lang === "id" ? "Wajib diisi." : "This field is required.";
  const phoneInvalid =
    lang === "id"
      ? "Nomor WhatsApp tidak valid. Gunakan 8-15 digit."
      : "Invalid WhatsApp number. Use 8-15 digits.";
  return z.object({
    name: z.string().trim().min(1, required).max(80, lang === "id" ? "Nama terlalu panjang." : "Name is too long."),
    phone: z
      .string()
      .trim()
      .min(1, required)
      .regex(/^[0-9+()\-\s]{8,20}$/, phoneInvalid)
      .refine((val) => val.replace(/\D/g, "").length >= 8 && val.replace(/\D/g, "").length <= 15, phoneInvalid),
    program: z.string().min(1, lang === "id" ? "Pilih program." : "Please select a program."),
    schedule: z.string().trim().max(120, lang === "id" ? "Teks terlalu panjang." : "Text is too long."),
    notes: z.string().trim().max(500, lang === "id" ? "Catatan terlalu panjang." : "Notes are too long."),
  });
}

export function TrialForm() {
  const { lang, t } = useLang();
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [waUrl, setWaUrl] = useState<string>("");

  const schema = useMemo(() => buildSchema(lang), [lang]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      program: "",
      schedule: "",
      notes: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    const selected = PROGRAMS.find((p) => p.slug === values.program);
    const programName = selected ? selected.name[lang] : values.program;

    const message =
      lang === "id"
        ? [
            `Halo Admin ${SITE.name}, saya ingin daftar / tanya jadwal trial class.`,
            "",
            `Nama: ${values.name}`,
            `No. WhatsApp: ${values.phone}`,
            `Program: ${programName}`,
            `Preferensi jadwal: ${values.schedule || "-"}`,
            `Catatan: ${values.notes || "-"}`,
            "",
            "Mohon info jadwal dan langkah pendaftaran selanjutnya. Terima kasih.",
          ].join("\n")
        : [
            `Hello ${SITE.name} admin, I would like to register / ask about a trial class schedule.`,
            "",
            `Name: ${values.name}`,
            `WhatsApp: ${values.phone}`,
            `Program: ${programName}`,
            `Preferred schedule: ${values.schedule || "-"}`,
            `Notes: ${values.notes || "-"}`,
            "",
            "Please share the schedule and next registration steps. Thank you.",
          ].join("\n");

    const url = buildWaLink(message);
    setWaUrl(url);
    setSubmitted(values);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const labelClass = "block text-xs font-bold uppercase tracking-[0.14em] text-muted";
  const errorClass = "mt-1.5 text-xs text-primary";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <div className="rounded-md border border-border bg-surface p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="space-y-2">
                <label htmlFor="trial-name" className={labelClass}>
                  {t("trial.form.name")} <span className="text-primary">*</span>
                </label>
                <input
                  id="trial-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("trial.form.placeholder.name")}
                  className={cn(inputClass, errors.name && "border-primary/60")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "trial-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name ? (
                  <p id="trial-name-error" className={errorClass} role="alert">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="trial-phone" className={labelClass}>
                  {t("trial.form.phone")} <span className="text-primary">*</span>
                </label>
                <input
                  id="trial-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder={t("trial.form.placeholder.phone")}
                  className={cn(inputClass, errors.phone && "border-primary/60")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "trial-phone-error" : undefined}
                  {...register("phone")}
                />
                {errors.phone ? (
                  <p id="trial-phone-error" className={errorClass} role="alert">
                    {errors.phone.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="trial-program" className={labelClass}>
                  {t("trial.form.program")} <span className="text-primary">*</span>
                </label>
                <select
                  id="trial-program"
                  className={cn(inputClass, errors.program && "border-primary/60")}
                  aria-invalid={!!errors.program}
                  aria-describedby={errors.program ? "trial-program-error" : undefined}
                  defaultValue=""
                  {...register("program")}
                >
                  <option value="" disabled>
                    {t("trial.form.placeholder.program")}
                  </option>
                  {PROGRAMS.map((program) => (
                    <option key={program.slug} value={program.slug}>
                      {program.name[lang]}
                    </option>
                  ))}
                </select>
                {errors.program ? (
                  <p id="trial-program-error" className={errorClass} role="alert">
                    {errors.program.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="trial-schedule" className={labelClass}>
                  {t("trial.form.schedule")}
                </label>
                <input
                  id="trial-schedule"
                  type="text"
                  placeholder={t("trial.form.placeholder.schedule")}
                  className={cn(inputClass, errors.schedule && "border-primary/60")}
                  aria-invalid={!!errors.schedule}
                  aria-describedby={errors.schedule ? "trial-schedule-error" : undefined}
                  {...register("schedule")}
                />
                {errors.schedule ? (
                  <p id="trial-schedule-error" className={errorClass} role="alert">
                    {errors.schedule.message}
                  </p>
                ) : (
                  <p className="text-xs text-muted">
                    {lang === "id"
                      ? "Opsional. Contoh: Senin 18:00 / Sabtu pagi."
                      : "Optional. Example: Monday 18:00 / Saturday morning."}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="trial-notes" className={labelClass}>
                  {t("trial.form.notes")}
                </label>
                <textarea
                  id="trial-notes"
                  rows={4}
                  placeholder={t("trial.form.placeholder.notes")}
                  className={cn(inputClass, "min-h-[120px] resize-y", errors.notes && "border-primary/60")}
                  aria-invalid={!!errors.notes}
                  aria-describedby={errors.notes ? "trial-notes-error" : undefined}
                  {...register("notes")}
                />
                {errors.notes ? (
                  <p id="trial-notes-error" className={errorClass} role="alert">
                    {errors.notes.message}
                  </p>
                ) : null}
              </div>

              <p className="text-xs leading-relaxed text-muted">
                {lang === "id"
                  ? "Dengan mengirim formulir ini, Anda akan diarahkan ke WhatsApp dengan pesan yang sudah disiapkan. Admin akan membantu konfirmasi jadwal."
                  : "Submitting this form will open WhatsApp with a prepared message. Our admin will help confirm the schedule."}
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? t("action.sending") : t("action.submit")}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-6 py-4" aria-live="polite">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary-muted/40 text-primary">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  {t("action.success")}
                </p>
                <h2 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl">
                  {lang === "id" ? "Pesan WhatsApp Siap Dikirim" : "WhatsApp Message Ready"}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {t("trial.successMsg")}
                </p>
              </div>

              <div className="rounded-md border border-border bg-background p-4 text-sm text-muted">
                <p className="font-semibold text-foreground">{submitted.name}</p>
                <p className="mt-1">{submitted.phone}</p>
                <p className="mt-1">
                  {PROGRAMS.find((p) => p.slug === submitted.program)?.name[lang] ?? submitted.program}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t("trial.successBtn")}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setWaUrl("");
                    reset();
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {lang === "id" ? "Isi Form Lagi" : "Fill Another Form"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:col-span-5">
        <div className="rounded-md border border-border bg-surface p-6 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            {lang === "id" ? "Info" : "Info"}
          </p>
          <h2 className="mt-3 font-display text-2xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-3xl">
            {t("trial.trust")}
          </h2>
          <div className="mt-6 space-y-5">
            <TrustItem
              icon={Shield}
              title={t("trial.trust1")}
              description={
                lang === "id"
                  ? "Belajar dengan arahan pelatih yang berpengalaman dan terstruktur."
                  : "Learn with guidance from experienced, structured coaches."
              }
            />
            <TrustItem
              icon={Users}
              title={t("trial.trust2")}
              description={
                lang === "id"
                  ? "Lingkungan latihan yang suportif untuk pemula maupun yang sudah berpengalaman."
                  : "A supportive training environment for beginners and experienced members alike."
              }
            />
            <TrustItem
              icon={Sparkles}
              title={t("trial.trust3")}
              description={
                lang === "id"
                  ? "Fasilitas latihan dijaga agar nyaman dipakai untuk sesi harian."
                  : "Training facilities are maintained for comfortable daily sessions."
              }
            />
          </div>

          <div className="mt-8 rounded-sm border border-border bg-background p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              {lang === "id" ? "Catatan penting" : "Important note"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {lang === "id"
                ? "Pendaftaran lewat form ini adalah permintaan jadwal/konsultasi. Ketersediaan kelas akan dikonfirmasi admin via WhatsApp."
                : "This form is a schedule/consultation request. Class availability will be confirmed by our admin via WhatsApp."}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function TrustItem({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Shield;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <p className="text-sm font-bold text-foreground">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  );
}
