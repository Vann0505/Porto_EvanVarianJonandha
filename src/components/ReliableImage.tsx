import { useState, ImgHTMLAttributes } from "react";

interface ReliableImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export default function ReliableImage({
  src,
  alt,
  className = "",
  ...rest
}: ReliableImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);

  // Sync if src prop changes (e.g. switching slides in modal)
  const effectiveSrc = currentSrc.startsWith(src) ? currentSrc : src;

  const handleError = () => {
    if (attempt < 3) {
      const nextAttempt = attempt + 1;
      setAttempt(nextAttempt);
      window.setTimeout(() => {
        const sep = src.includes("?") ? "&" : "?";
        setCurrentSrc(`${src}${sep}v=${nextAttempt}`);
      }, 220 * nextAttempt);
    }
  };

  return (
    <img
      {...rest}
      src={effectiveSrc}
      alt={alt}
      onError={handleError}
      decoding="async"
      className={className}
    />
  );
}
