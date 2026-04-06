import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { bloomTransition } from "@/lib/motion";

const WhereWeAct = () => (
  <div className="py-20">
    <div className="container mx-auto px-4 lg:px-8">
      <SectionHeading tag="Where We Act" title="Our Reach in Nepal" description="Based in Kathmandu, we serve children from the most vulnerable communities across the valley." />
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div {...bloomTransition} className="space-y-6">
          {[
            { area: "Kathmandu Valley", desc: "Our main center and school located in the heart of Nepal's capital." },
            { area: "Surrounding Districts", desc: "Outreach programs extending support to neighboring communities in need." },
            { area: "Rural Communities", desc: "Awareness and education initiatives for underserved rural families." },
          ].map(item => (
            <div key={item.area} className="flex gap-4 bg-card rounded-2xl p-5 shadow-soft">
              <div className="w-10 h-10 bg-coral-light rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{item.area}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
        <motion.div {...bloomTransition} className="rounded-3xl overflow-hidden shadow-soft bg-muted h-80">
          <iframe
            src="https://maps.google.com/maps?q=Orchid%20Garden%20Nepal,%20Kaldhara%20Marg,%20Kathmandu&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            title="Orchid Garden Nepal Location"
          />
        </motion.div>
      </div>
    </div>
  </div>
);

export default WhereWeAct;
