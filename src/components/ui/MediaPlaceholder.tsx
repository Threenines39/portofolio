import { ImageIcon, Video } from "lucide-react";

const gradients = [
  "from-[#c4b5fd] via-[#e9d5ff] to-[#fbcfe8]",
  "from-[#a5f3fc] via-[#c4b5fd] to-[#f5d0fe]",
  "from-[#ddd6fe] via-[#fae8ff] to-[#bae6fd]",
  "from-[#fbcfe8] via-[#e9d5ff] to-[#a5b4fc]",
];

type Props = {
  src?: string;
  alt: string;
  label?: string;
  variant?: number;
  dark?: boolean;
  video?: boolean;
  className?: string;
};

/** Menampilkan gambar jika `src` ada, jika tidak tampilkan placeholder bergradasi. */
export function MediaPlaceholder({ src, alt, label, variant = 0, dark, video, className = "" }: Props) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
  }
  const Ico = video ? Video : ImageIcon;
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${
        dark ? "from-[#1e1b3a] via-[#2a1f4d] to-[#3b0764]" : gradients[variant % gradients.length]
      } ${className}`}
    >
      <Ico className={`h-8 w-8 ${dark ? "text-white/50" : "text-plum/50"}`} />
      {label && (
        <span className={`eyebrow text-[0.62rem] ${dark ? "text-white/50" : "text-plum/60"}`}>{label}</span>
      )}
    </div>
  );
}
