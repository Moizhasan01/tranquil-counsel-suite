import { Camera } from "lucide-react";

export function PhotoPlaceholder({
  label = "Photo — Coming Soon",
  caption,
  ratio = "aspect-[4/5]",
}: {
  label?: string;
  caption?: string;
  ratio?: string;
}) {
  return (
    <figure className="w-full">
      <div
        className={`${ratio} w-full border border-brown-mid/40 bg-cream p-3 shadow-[0_20px_50px_-30px_rgba(59,42,26,0.4)]`}
      >
        <div className="w-full h-full border border-gold/40 bg-bg-section flex flex-col items-center justify-center gap-3 text-text-muted">
          <Camera size={36} className="text-gold/70" strokeWidth={1.25} />
          <span className="text-xs uppercase tracking-[0.25em]">{label}</span>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm italic text-text-muted font-display">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
