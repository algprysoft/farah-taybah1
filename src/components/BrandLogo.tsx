import { cn } from "@/lib/utils";

const logoLightBg = "/lovable-uploads/55adbee9-ca69-4304-a232-29e12a2c58ec.png";
const logoDarkBg = "/lovable-uploads/70cc6157-f297-4c53-9c65-8790a619c477.png";

type BrandLogoProps = {
  alt?: string;
  context?: "header" | "hero" | "footer" | "content";
  bg?: "light" | "dark";
  className?: string;
  imgClassName?: string;
};

const sizes = {
  header: "h-20 sm:h-24 lg:h-[108px]",
  hero: "h-24 md:h-[120px] lg:h-36",
  footer: "h-[120px] md:h-36",
  content: "h-[72px] md:h-24",
};

const BrandLogo = ({
  alt = "شركة فرح طيبة الرائدة",
  context = "content",
  bg = "light",
  className,
  imgClassName,
}: BrandLogoProps) => {
  const logoSrc = bg === "dark" ? logoDarkBg : logoLightBg;

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center",
        className
      )}
    >
      <img
        src={logoSrc}
        alt={alt}
        className={cn("w-auto object-contain", sizes[context], imgClassName)}
        loading="eager"
      />
    </div>
  );
};

export default BrandLogo;
