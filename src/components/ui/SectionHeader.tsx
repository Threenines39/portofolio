type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  gradientBar?: boolean;
};

/** Pola header berulang: eyebrow mono → judul tebal plum → garis gradasi → subjudul. */
export function SectionHeader({ eyebrow, title, subtitle, align = "left", gradientBar = true }: Props) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`eyebrow flex items-center gap-3 text-violet-deep ${center ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-violet-deep/60" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-violet-deep/50" />}
      </div>
      <h2 className="section-title mt-3 text-[clamp(1.85rem,4.45vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-balance text-ink">
        {title}
      </h2>
      {gradientBar && (
        <div className={`gradient-signature mt-4 h-[3px] w-2/5 max-w-56 rounded-full ${center ? "mx-auto" : ""}`} />
      )}
      {subtitle && <p className={`mt-4 max-w-[66ch] text-[clamp(0.95rem,1.3vw,1.075rem)] leading-relaxed text-pretty text-body ${center ? "mx-auto text-balance" : ""}`}>{subtitle}</p>}
    </div>
  );
}
