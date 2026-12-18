"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SITE } from "@/content/site";
import { CHAMPIONS, CHAMPION_EVENT_HIGHLIGHTS, CHAMPION_STATS, type Champion, type ChampionMedal } from "@/content/champions";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import "./champions-tcg.css";

const TIER: Record<
  ChampionMedal,
  {
    label: { id: string; en: string };
    ring: string;
    glow: string;
    badge: string;
    text: string;
    max: number;
    name: { id: string; en: string };
    desc: { id: string; en: string };
    /** Card accent (--t1) used by foil layers and the modal kicker. */
    t1: string;
    /** Grid-card accent (--c) used by hover border/glow and footer tier name. */
    color: string;
  }
> = {
  gold: {
    label: { id: "Gold", en: "Gold" },
    ring: "border-[#d6b25a]/70",
    glow: "shadow-[0_0_0_1px_rgba(214,178,90,.25),0_20px_60px_rgba(214,178,90,.12)]",
    badge: "bg-[#d6b25a]/15 text-[#f5d77a] border-[#d6b25a]/40",
    text: "text-[#f5d77a]",
    max: 16,
    t1: "#ffd66b",
    color: "#d6b25a",
    name: { id: "Gold Champion", en: "Gold Champion" },
    desc: {
      id: "Foil pelangi, sinar cahaya berputar, dan bara api yang naik dari bawah. Kartu paling mengintimidasi untuk juara 1.",
      en: "Rainbow foil, rotating light rays, and embers rising from below. The most intimidating card for 1st-place champions.",
    },
  },
  silver: {
    label: { id: "Silver", en: "Silver" },
    ring: "border-[#c7ccd1]/60",
    glow: "shadow-[0_0_0_1px_rgba(199,204,209,.2),0_20px_60px_rgba(199,204,209,.08)]",
    badge: "bg-[#c7ccd1]/10 text-[#e5e7eb] border-[#c7ccd1]/35",
    text: "text-[#e5e7eb]",
    max: 12,
    t1: "#d9dee6",
    color: "#c7ccd1",
    name: { id: "Silver Challenger", en: "Silver Challenger" },
    desc: {
      id: "Serat karbon dingin dengan goresan cakar baja yang menyala dan petir yang menyambar.",
      en: "Cold carbon fiber with glowing steel claw slashes and lightning strikes.",
    },
  },
  bronze: {
    label: { id: "Bronze", en: "Bronze" },
    ring: "border-[#c58a5a]/60",
    glow: "shadow-[0_0_0_1px_rgba(197,138,90,.2),0_20px_60px_rgba(197,138,90,.08)]",
    badge: "bg-[#c58a5a]/10 text-[#f2c79a] border-[#c58a5a]/35",
    text: "text-[#f2c79a]",
    max: 8,
    t1: "#e6a56d",
    color: "#c58a5a",
    name: { id: "Bronze Fighter", en: "Bronze Fighter" },
    desc: {
      id: "Logam tempa dengan retakan lava membara dan percikan bara. Petarung yang baru naik podium.",
      en: "Forged metal with glowing lava cracks and ember sparks. A fighter who just reached the podium.",
    },
  },
};

/** Person-silhouette fallback shown when a champion photo fails to load (as in the prototype). */
const SILHOUETTE_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 125' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23553'/%3E%3Cstop offset='1' stop-color='%23221'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='125' fill='url(%23g)'/%3E%3Ccircle cx='50' cy='46' r='17' fill='%23888'/%3E%3Cpath d='M12 125c0-30 16-46 38-46s38 16 38 46z' fill='%23888'/%3E%3C/svg%3E";
const SILHOUETTE_BG = `url("${SILHOUETTE_SRC}")`;

function ChampionCardButton({ c, onOpen }: { c: Champion; onOpen: (c: Champion, trigger: HTMLElement) => void }) {
  const { t, lang } = useLang();
  const tier = TIER[c.medal];
  const [imgSrc, setImgSrc] = useState(c.photo);

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--gx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--gy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  return (
    <button
      type="button"
      onClick={(e) => onOpen(c, e.currentTarget)}
      onPointerMove={onPointerMove}
      aria-label={`${t("champions.viewCard")} ${c.publicName}`}
      className={cn(
        "champ-card group relative overflow-hidden rounded-[18px] border border-border bg-surface-elevated text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        c.medal,
      )}
    >
      <div className="relative z-[1] aspect-[4/5] overflow-hidden bg-background">
        <Image
          src={imgSrc}
          alt={c.publicName}
          fill
          style={{ objectPosition: c.pos }}
          onError={() => setImgSrc(SILHOUETTE_SRC)}
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,rgba(10,10,11,.10),rgba(10,10,11,.68))",
          }}
        />
        <div className="champ-badge absolute left-[14px] top-[14px] rounded-full px-2.5 py-[7px] text-[11px] font-black uppercase tracking-[0.08em]">
          {t(`champions.${c.medal}`)}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-[18px] [text-shadow:0_2px_10px_#000]">
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-zinc-300">
            {t("champions.cardLabel")}
          </p>
          <h3 className="font-display text-[32px] uppercase leading-[0.9] tracking-[0.01em] text-white">
            {c.publicName}
          </h3>
        </div>
      </div>
      <div className="relative z-[1] p-[18px]">
        <p className="text-[19px] font-extrabold leading-snug text-foreground">{c.publicName}</p>
        <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#fca5a5]">
          {c.program} • {SITE.name}
        </p>
        <p className="mt-2.5 min-h-[44px] text-sm leading-relaxed text-muted">
          {c.event} — {c.resultLabel[lang]}.
        </p>
        <div className="mt-3.5 flex items-center justify-between border-t border-[#242427] pt-3 text-xs font-bold">
          <span className="text-muted">{t("champions.viewCard")}</span>
          <b className="champ-tier">{tier.name[lang]}</b>
        </div>
      </div>
    </button>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (<div className="tcg-d"><i>{label}</i><b>{value}</b></div>);
}

type Particle = { x: number; y: number; vx: number; vy: number; s: number; l: number; d: number; h: number; p?: number };
type Bolt = { pts: [number, number][]; l: number };

function ChampionModal({ champion, serial, onClose }: { champion: Champion; serial: number; onClose: () => void }) {
  const { t, lang } = useLang();
  const [flipped, setFlipped] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cvRef = useRef<HTMLCanvasElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const springRef = useRef<{ tfl: number; setTfl: (v: number) => void } | null>(null);
  const tier = TIER[champion.medal];
  const rank = champion.medal === "gold" ? 1 : champion.medal === "silver" ? 2 : 3;
  const [artSil, setArtSil] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const im = new window.Image();
    im.onerror = () => {
      if (!cancelled) setArtSil(true);
    };
    im.src = champion.photo;
    return () => {
      cancelled = true;
    };
  }, [champion.photo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cardRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    const cv = cvRef.current;
    if (!wrap || !card || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = { rx: 0, ry: 0, fl: 0, px: 50, py: 50, o: 0, trx: 0, try: 0, tfl: 0, tpx: 50, tpy: 50, to: 0, hover: false, max: tier.max, run: true };
    let P: Particle[] = [];
    let W = 0; let H = 0; let lastBolt = 0; let bolts: Bolt[] = []; let raf = 0;
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

    const sizeCv = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };

    const spawn = () => {
      if (champion.medal === "gold") P.push({ x: Math.random() * W, y: H + 4, vx: (Math.random() - .5) * .4, vy: -(.5 + Math.random() * 1.3), s: 1 + Math.random() * 2.4, l: 1, d: .003 + Math.random() * .004, h: 26 + Math.random() * 30, p: Math.random() * 6 });
      else { const L = Math.random() < .5; P.push({ x: L ? W * .1 : W * .9, y: H * .97, vx: (L ? 1 : -1) * (.6 + Math.random() * 2.2), vy: -(2.5 + Math.random() * 4.5), s: 1 + Math.random() * 1.4, l: 1, d: .012 + Math.random() * .016, h: 16 + Math.random() * 22 }); }
    };

    const drawP = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const r = S.hover ? 2 : 1;
      if (champion.medal === "gold" && P.length < 75 && Math.random() < .6 * r) spawn();
      if (champion.medal === "bronze" && P.length < 90 && Math.random() < .1 * r) for (let i = 0; i < 4; i++) spawn();
      if (champion.medal === "silver" && t - lastBolt > (S.hover ? 500 : 1100) + Math.random() * 900) {
        lastBolt = t; let x = Math.random() * W, y = H * .04; const pts: [number, number][] = [[x, y]];
        for (let i = 0; i < 11; i++) { x += (Math.random() - .5) * 34; y += 14 + Math.random() * 12; pts.push([x, y]); }
        bolts.push({ pts, l: 1 });
      }
      for (const p of P) {
        if (champion.medal === "gold") {
          p.x += p.vx + Math.sin(t / 480 + (p.p ?? 0)) * .35; p.y += p.vy; p.l -= p.d;
          const a = Math.max(0, p.l) * (.65 + .35 * Math.sin(t / 80 + (p.p ?? 0)));
          ctx.fillStyle = `hsla(${p.h},100%,60%,${a * .25})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 2.6, 0, 6.3); ctx.fill();
          ctx.fillStyle = `hsla(${p.h},100%,72%,${a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.3); ctx.fill();
        } else if (champion.medal === "bronze") {
          p.vy += .13; p.x += p.vx; p.y += p.vy; p.l -= p.d;
          ctx.strokeStyle = `hsla(${p.h},100%,62%,${Math.max(0, p.l)})`; ctx.lineWidth = p.s; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6); ctx.stroke();
        }
      }
      P = P.filter((p) => p.l > 0 && p.y < H + 20 && p.y > -20);
      for (const b of bolts) {
        ctx.lineJoin = "round";
        ([[6, .22], [1.6, 1]] as [number, number][]).forEach(([w, al]) => { ctx.strokeStyle = `rgba(160,210,255,${b.l * al})`; ctx.lineWidth = w; ctx.beginPath(); b.pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); });
        b.l -= .07;
      }
      bolts = bolts.filter((b) => b.l > 0);
    };

    const frame = (t: number) => {
      if (!S.run) return;
      if (!S.hover) {
        const s = t / 1000, x = .5 + .3 * Math.sin(s * .9), y = .42 + .22 * Math.cos(s * .7);
        if (reduce) { S.tpx = 35; S.tpy = 30; S.to = .6; S.try = 0; S.trx = 0; }
        else { S.tpx = x * 100; S.tpy = y * 100; S.try = (x - .5) * 2 * S.max * .55; S.trx = (.5 - y) * 2 * S.max * .55; S.to = .55; }
      }
      const k = S.hover ? .2 : .08;
      S.rx = lerp(S.rx, S.trx, k); S.ry = lerp(S.ry, S.try, k); S.px = lerp(S.px, S.tpx, .25); S.py = lerp(S.py, S.tpy, .25); S.o = lerp(S.o, S.to, .12); S.fl = lerp(S.fl, S.tfl, .1);
      wrap.style.setProperty("--rx", `${S.rx.toFixed(2)}deg`);
      wrap.style.setProperty("--ry", `${S.ry.toFixed(2)}deg`);
      card.style.setProperty("--flip", `${S.fl.toFixed(2)}deg`);
      wrap.style.setProperty("--px", `${S.px.toFixed(1)}%`);
      wrap.style.setProperty("--py", `${S.py.toFixed(1)}%`);
      wrap.style.setProperty("--o", `${S.o.toFixed(3)}`);
      drawP(t);
      raf = window.requestAnimationFrame(frame);
    };

    const aim = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      S.hover = true; S.tpx = x * 100; S.tpy = y * 100; S.try = (x - .5) * 2 * S.max; S.trx = (.5 - y) * 2 * S.max; S.to = 1;
    };
    const leave = () => { S.hover = false; };
    const up = (e: PointerEvent) => { if (e.pointerType !== "mouse") window.setTimeout(() => { S.hover = false; }, 1200); };

    wrap.addEventListener("pointerenter", aim);
    wrap.addEventListener("pointermove", aim);
    wrap.addEventListener("pointerleave", leave);
    wrap.addEventListener("pointerup", up);
    const onResize = () => { if (S.run) sizeCv(); };
    window.addEventListener("resize", onResize);

    // reveal animation
    S.ry = -110; S.rx = 8; S.fl = 0; S.tfl = 0; S.try = 0; S.trx = 0; S.o = 1.4; S.to = 0; S.hover = false;
    springRef.current = { tfl: 0, setTfl: (v: number) => { S.tfl = v; } };
    const flash = flashRef.current;
    if (flash && !reduce) { flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go"); }
    requestAnimationFrame(() => { sizeCv(); raf = window.requestAnimationFrame(frame); });

    return () => {
      S.run = false; window.cancelAnimationFrame(raf); springRef.current = null;
      wrap.removeEventListener("pointerenter", aim);
      wrap.removeEventListener("pointermove", aim);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("pointerup", up);
      window.removeEventListener("resize", onResize);
    };
  }, [champion.medal, tier.max]);

  const toggleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    springRef.current?.setTfl(next ? 180 : 0);
  };

  return (
    <div ref={dialogRef} className="fixed inset-0 z-[80] overflow-y-auto p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={champion.publicName}>
      <button
        className="absolute inset-0 backdrop-blur-[10px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(20,20,24,.82), rgba(0,0,0,.94))",
        }}
        aria-label={t("champions.close")}
        onClick={onClose}
      />
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1000px] items-center justify-center py-4">
        <div className="relative grid w-full gap-[30px] lg:grid-cols-[minmax(300px,400px)_1fr] lg:items-center lg:gap-14">
          <button
            type="button"
            onClick={onClose}
            aria-label={t("champions.close")}
            className="absolute -top-2 right-0 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3a3a3f] bg-[#171719] text-white shadow-lg transition-colors hover:bg-[#232326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:-right-2"
          >
            <X className="h-5 w-5" />
          </button>
        <div ref={wrapRef} className={cn("tcg-wrap mx-auto w-full max-w-[420px]", champion.medal, "enter")} data-flip-target="0">
          <div className="tcg-aura" />
          <div ref={cardRef} className="tcg-card" role="button" tabIndex={0} aria-label={t("champions.flipHint")}
            onClick={toggleFlip}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleFlip(); } }}>
            <div className="tcg-face tcg-front">
              <div
                className="tcg-art"
                style={{
                  backgroundImage: `linear-gradient(180deg,rgba(10,10,11,.10),rgba(10,10,11,.68)), ${artSil ? SILHOUETTE_BG : `url('${champion.photo}')`}`,
                  backgroundPosition: artSil ? "center" : champion.pos,
                }}
              />
              <div className="tcg-shade" />
              <div className="tcg-ghost">{rank}</div>
              <div className="tcg-inner">
                <div className="tcg-row">
                  <div><div className="tcg-brand">Black Ant Academy</div><div className="tcg-series">{t("champions.cardSeries")}</div></div>
                  <div className="tcg-seal">{rank}</div>
                </div>
                <div className="tcg-bottom">
                  <div className="tcg-prog">{champion.program}</div>
                  <div className="tcg-name">{champion.publicName}</div>
                  <div className="tcg-chips">
                    <span className="tcg-chip hl">{champion.resultLabel[lang]}</span>
                    <span className="tcg-chip">{champion.event}</span>
                  </div>
                  <div className="tcg-stats">
                    <div className="tcg-stat"><i>{t("champions.front.division")}</i><b>{champion.division?.[lang] ?? "-"}</b></div>
                    <div className="tcg-stat"><i>{t("champions.front.year")}</i><b>{champion.year}</b></div>
                    <div className="tcg-stat"><i>{t("champions.front.tier")}</i><b>{t(`champions.${champion.medal}`)}</b></div>
                  </div>
                  <div className="tcg-foot">
                    <span>No. {String(serial).padStart(3, "0")} / {String(CHAMPION_STATS.totalMedals).padStart(3, "0")}</span>
                    <span>{lang === "id" ? "Klik untuk balik" : "Click to flip"}</span>
                  </div>
                </div>
              </div>
              <div className="tcg-frame" />
              <div className="tcg-rays" /><div className="tcg-fx tcg-holo" /><div className="tcg-pat" /><div className="tcg-claw" /><canvas ref={cvRef} className="tcg-fx tcg-canvas" style={{ width: "100%", height: "100%" }} /><div className="tcg-fx tcg-glare" /><div className="tcg-fx tcg-edge" /><div className="tcg-rim" />
            </div>
            <div className="tcg-face tcg-back">
              <div className="tcg-inner">
                <div className="tcg-row">
                  <div><div className="tcg-brand">{t("champions.back.profile")}</div><div className="tcg-btitle">{champion.publicName}</div></div>
                  <div className="tcg-seal">{rank}</div>
                </div>
                <div className="tcg-grid2">
                  <Field label={t("champions.back.program")} value={champion.division?.[lang] ?? champion.program} />
                  <Field label={t("champions.front.tier")} value={t(`champions.${champion.medal}`)} />
                  <div className="tcg-d full"><i>{t("champions.back.achievement")}</i><b>{champion.event} — {champion.resultLabel[lang]} ({champion.year})</b></div>
                </div>
                <div className="tcg-story">{champion.story[lang]}</div>
                <div className="tcg-back-logo"><Image src="/images/logo.png" alt="Black Ant Academy" width={72} height={72} /></div>
                <div className="tcg-foot" style={{ marginTop: "auto" }}><span>{t("champions.back.official")}</span><span>{lang === "id" ? "Klik untuk balik" : "Click to flip"}</span></div>
              </div>
              <div className="tcg-frame" />
              <div className="tcg-fx tcg-holo" style={{ ["--holo" as string]: ".35" }} /><div className="tcg-pat" /><div className="tcg-fx tcg-glare" /><div className="tcg-fx tcg-edge" /><div className="tcg-rim" />
            </div>
          </div>
          <div ref={flashRef} className="flash" />
        </div>

          <div>
            <p
              className="text-xs font-extrabold uppercase tracking-[0.16em]"
              style={{ color: tier.t1 }}
            >
              {tier.name[lang]}
            </p>
            <h2 className="mt-2.5 font-display text-[44px] uppercase leading-[0.9] text-white lg:text-[60px]">
              Champion<br />Card.
            </h2>
            <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-zinc-300">
              {champion.publicName} — {tier.desc[lang]}{" "}
              {lang === "id"
                ? "Depan untuk highlight prestasi, belakang untuk detail profil."
                : "Front for the achievement highlight, back for the athlete profile."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={toggleFlip}
                className="inline-flex min-h-12 items-center rounded-[10px] bg-primary px-6 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(227,27,35,.25)] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {flipped ? (lang === "id" ? "Lihat Depan" : "Show Front") : (lang === "id" ? "Balik Kartu" : "Flip Card")}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-12 items-center rounded-[10px] border border-white/20 bg-transparent px-6 text-sm font-extrabold text-white transition-colors hover:border-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {t("champions.close")}
              </button>
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-zinc-400">
              {t("champions.privacyNote")}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">
              {t("champions.dummyNote")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChampionsView() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<"all" | ChampionMedal>("all");
  const [active, setActive] = useState<Champion | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const handleOpenChampion = (c: Champion, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(c);
  };
  const handleCloseChampion = () => {
    setActive(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };
  const filtered = useMemo(() => CHAMPIONS.filter((c) => (filter === "all" ? true : c.medal === filter)), [filter]);
  const filters: { key: "all" | ChampionMedal; label: string }[] = [
    { key: "all", label: t("champions.filterAll") },
    { key: "gold", label: t("champions.gold") },
    { key: "silver", label: t("champions.silver") },
    { key: "bronze", label: t("champions.bronze") },
  ];

  return (
    <main className="bg-background pb-20 pt-28 md:pb-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("champions.pageEyebrow")} title={t("champions.pageTitle")} subtitle={t("champions.pageSubtitle")} />

        <div className="mt-10 grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {CHAMPION_EVENT_HIGHLIGHTS.map((ev) => {
            const isIbca = ev.event.toLowerCase().includes("ibca");
            return (
              <article key={ev.event} className="rounded-[18px] border border-border bg-surface p-6">
                <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary">
                  {ev.event}
                </span>
                <h3 className="mt-3.5 font-display text-3xl uppercase leading-[0.95] text-foreground">
                  {isIbca
                    ? lang === "id"
                      ? <>9 Atlet Turun.<br />Pulang Bawa Hasil.</>
                      : <>9 Athletes Showed Up.<br />Came Home With Results.</>
                    : lang === "id"
                      ? "Langkah Berani di Ring."
                      : "A Brave Step Into the Ring."}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{ev.summary[lang]}</p>
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-border bg-background/60 p-3">
                    <div className="font-display text-[34px] leading-none text-[#d6b25a]">{ev.gold}</div>
                    <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{t("champions.gold")}</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-3">
                    <div className="font-display text-[34px] leading-none text-[#c7ccd1]">{ev.silver}</div>
                    <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{t("champions.silver")}</div>
                  </div>
                  {isIbca && ev.athletes ? (
                    <div className="rounded-xl border border-border bg-background/60 p-3">
                      <div className="font-display text-[34px] leading-none text-foreground">{ev.athletes}</div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{t("champions.athletesCompeted")}</div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-border bg-background/60 p-3">
                      <div className="font-display text-[34px] leading-none text-[#c58a5a]">{ev.bronze}</div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{t("champions.bronze")}</div>
                    </div>
                  )}
                </div>
                <p className="mt-4 text-[10px] leading-relaxed text-muted/70">{ev.source}</p>
              </article>
            );
          })}

          <article
            className="rounded-[18px] border border-border p-6"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(227,27,35,.28), transparent 40%), linear-gradient(180deg,#1a1414,#121214)",
            }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#fecaca]">
              {t("champions.totalMedals")}
            </span>
            <div className="mt-3.5 font-display text-[96px] leading-[0.85] text-white">
              {CHAMPION_STATS.totalMedals}
              <span className="text-primary">+</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {lang === "id"
                ? "Di balik angka ini ada murid yang layak dapat spotlight di website resmi."
                : "Behind this number are students who deserve the spotlight on the official website."}
            </p>
          </article>
        </div>

        <div className="mb-[18px] mt-11 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#fca5a5]">
              <span className="h-0.5 w-7 bg-primary" aria-hidden="true" />
              {lang === "id" ? "Spotlight Juara" : "Champion Spotlight"}
            </p>
            <h2 className="mt-3.5 font-display text-4xl uppercase leading-[0.95] text-foreground md:text-[42px]">
              {lang === "id" ? <>Tiga Tier Foil.<br />Satu Koleksi.</> : <>Three Foil Tiers.<br />One Collection.</>}
            </h2>
          </div>
          <p className="max-w-[560px] text-sm leading-relaxed text-muted">
            {lang === "id" ? (
              <>
                <b className="text-foreground">Gold</b>: foil pelangi, sinar cahaya berputar, dan bara api yang naik.{" "}
                <b className="text-foreground">Silver</b>: serat karbon, goresan cakar baja, dan petir listrik.{" "}
                <b className="text-foreground">Bronze</b>: logam tempa dengan retakan lava dan percikan bara.
              </>
            ) : (
              <>
                <b className="text-foreground">Gold</b>: rainbow foil, rotating light rays, and rising embers.{" "}
                <b className="text-foreground">Silver</b>: carbon fiber, steel claw slashes, and lightning.{" "}
                <b className="text-foreground">Bronze</b>: forged metal with lava cracks and ember sparks.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f.key} type="button" onClick={() => setFilter(f.key)}
              className={cn("min-h-11 rounded-md border px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", filter === f.key ? "border-primary bg-primary text-white" : "border-border bg-surface text-muted hover:text-foreground")}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((c) => (<ChampionCardButton key={c.slug} c={c} onOpen={handleOpenChampion} />))}
        </div>
        {filtered.length === 0 && <div className="mt-6 rounded-md border border-border bg-surface p-8 text-center text-sm text-muted">{t("champions.empty")}</div>}

        <p className="mt-8 text-xs leading-relaxed text-muted">{t("champions.privacyNote")}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">{t("champions.dummyNote")}</p>

        <div className="mt-14 rounded-md border border-primary/30 bg-surface p-8 md:p-10">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">{t("champions.eyebrow")}</p>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] text-foreground md:text-5xl">{t("champions.ctaTitle")}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{t("champions.ctaDesc")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/trial" className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{t("action.tryFree")}</Link>
            <a href={SITE.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md border border-border px-6 text-sm font-bold text-foreground hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{t("action.consultWA")}</a>
          </div>
        </div>
      </div>

      {active && (
        <ChampionModal
          champion={active}
          serial={CHAMPIONS.findIndex((x) => x.slug === active.slug) + 1}
          onClose={handleCloseChampion}
        />
      )}
    </main>
  );
}
