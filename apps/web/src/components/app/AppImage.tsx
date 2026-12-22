// @boundary: server
// Envoltorio de imagen sobre next/image.
import Image from "next/image";

interface AppImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export function AppImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
}: AppImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
