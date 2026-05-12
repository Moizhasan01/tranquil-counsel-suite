import attorneyPhoto from "@/assets/attorney-photo.webp";

export function PhotoPlaceholder({
  label,
  caption,
  ratio = "aspect-[4/5]",
  src = attorneyPhoto,
  alt = "Attorney LaTri-c-ea McClendon, Esq.",
}: {
  label?: string;
  caption?: string;
  ratio?: string;
  src?: string;
  alt?: string;
}) {
  // label is accepted for backward compatibility but no longer rendered
  void label;
  return (
    <figure className="w-full">
      <div
        className={`${ratio} w-full border border-brown-mid/40 bg-cream p-3 shadow-[0_20px_50px_-30px_rgba(59,42,26,0.4)]`}
      >
        <div className="w-full h-full border border-gold/40 overflow-hidden bg-bg-section">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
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
