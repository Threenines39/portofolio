type Props = {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  fade?: boolean;
};

/** Infinite marquee CSS murni: konten digandakan 2x lalu digeser -50% secara linear. */
export function MarqueeRow({ children, reverse, duration = 30, className = "", fade = true }: Props) {
  return (
    <div className={`pause-on-hover overflow-hidden ${fade ? "mask-fade-x" : ""} ${className}`}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
