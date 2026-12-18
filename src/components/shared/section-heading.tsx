import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  titleAs: Tag = "h2",
  light = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        centered && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
          <span
            className="inline-block h-px w-8 bg-primary/80"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
          {centered ? (
            <span
              className="inline-block h-px w-8 bg-primary/80"
              aria-hidden="true"
            />
          ) : null}
        </p>
      ) : null}
      <Tag
        className={cn(
          "font-display text-4xl uppercase leading-[0.95] tracking-[0.02em] sm:text-5xl lg:text-6xl",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </Tag>
      {subtitle ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            centered && "mx-auto",
            light ? "text-zinc-300" : "text-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
