import { motion } from "framer-motion";
import { BookOpen, Utensils, Heart, Palette, Shield, Sprout } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { bloomWithDelay } from "@/lib/motion";

const services = [
  { icon: BookOpen, title: "Education", desc: "Multi-faceted curriculum encouraging creativity, critical thinking, and self-discovery for children ages 6 months to 9 years." },
  { icon: Utensils, title: "Daily Meals", desc: "Nutritious meals provided every day to ensure our children have the energy to learn and play." },
  { icon: Heart, title: "Emotional Support", desc: "A safe, loving environment where children can heal, grow, and feel they belong." },
  { icon: Palette, title: "Creative Arts", desc: "Art, music, and dance programs that allow children to express themselves and build confidence." },
  { icon: Shield, title: "Child Protection", desc: "Advocating for and protecting the rights, welfare, and health of every child in our care." },
  { icon: Sprout, title: "Life Skills", desc: "Teaching practical life skills to foster independence and prepare children for the future." },
];

const WhatWeDo = () => (
  <div className="py-20">
    <div className="container mx-auto px-4 lg:px-8">
      <SectionHeading tag="What We Do" title="Our Programs & Services" description="We provide holistic care and education to help every child reach their full potential." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((item, i) => (
          <motion.div key={item.title} {...bloomWithDelay(i * 0.1)} className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-coral-light rounded-2xl flex items-center justify-center mb-5">
              <item.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg text-foreground mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default WhatWeDo;
