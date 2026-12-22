// @boundary: server
import { brand } from "@/config/brand";
import { AppImage } from "./AppImage";

export type MascotPose = "wave" | "read" | "cheer" | "think";

const sizes = { sm: 96, md: 160, lg: 224 } as const;

interface MascotProps {
  pose: MascotPose;
  size?: keyof typeof sizes;
  // Vacío si el texto contiguo ya comunica lo mismo.
  alt?: string;
  className?: string;
}

export function Mascot({
  pose,
  size = "md",
  alt = "",
  className,
}: MascotProps) {
  const px = sizes[size];
  return (
    <AppImage
      src={`${brand.mascot.basePath}/${pose}.webp`}
      alt={alt}
      width={px}
      height={px}
      {...(className ? { className } : {})}
    />
  );
}
