import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  motion?: "hero" | "card";
};

export function CoverImage({
  src,
  alt,
  priority = false,
  className = "object-cover",
  sizes = "100vw",
  motion,
}: Props) {
  const motionClass = motion === "hero" ? "hero-media-img" : motion === "card" ? "card-media-img" : "";
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      fetchPriority={priority ? "high" : "auto"}
      sizes={sizes}
      className={`${className} ${motionClass}`.trim()}
    />
  );
}
