import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "right";
  light?: boolean;
};

const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  className,
  align = "center",
  light = false,
}: SectionHeaderProps) => {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12", centered ? "text-center" : "text-right", className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            "font-heading text-sm font-bold tracking-[0.08em] mb-3",
            light ? "text-secondary" : "text-primary",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={cn(
          "font-heading font-black text-3xl md:text-4xl lg:text-5xl leading-tight",
          light ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={cn(
            "font-body text-base md:text-lg max-w-3xl mt-4 leading-relaxed",
            centered && "mx-auto",
            light ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
};

export default SectionHeader;
