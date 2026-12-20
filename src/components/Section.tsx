import { cn } from "@/lib/utils";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

interface SectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
}

export const Section = ({ children, className, ...props }: SectionProps) => {
  const reducedMotion = useReducedMotion();
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, margin: "0px" }}
      className={cn(
        "site-section w-full flex flex-col items-center px-5 sm:px-8 py-12 md:py-16",
        className
      )}
      {...props}
    >
      <div className="max-w-5xl w-full section-surface">{children}</div>
    </motion.section>
  );
};