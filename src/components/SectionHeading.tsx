import { motion } from "framer-motion";
import { bloomTransition } from "@/lib/motion";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionHeading = ({ tag, title, description, center = true }: SectionHeadingProps) => (
  <motion.div {...bloomTransition} className={`max-w-2xl mb-12 ${center ? "mx-auto text-center" : ""}`}>
    {tag && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-coral-light text-primary text-xs font-semibold uppercase tracking-wider mb-4">
        {tag}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">{title}</h2>
    {description && <p className="text-muted-foreground leading-relaxed">{description}</p>}
  </motion.div>
);

export default SectionHeading;
