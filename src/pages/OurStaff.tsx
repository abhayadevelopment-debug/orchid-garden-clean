import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { bloomWithDelay } from "@/lib/motion";

import founderImg from "@/assets/founder.png";
import specialTeachersImg from "@/assets/special_teachers.png";
import teachersImg from "@/assets/teachers.png";
import didisImg from "@/assets/didis.png";

const staffGroups = [
  { name: "Founder", image: founderImg },
  { name: "Special Teachers", image: specialTeachersImg },
  { name: "Teachers", image: teachersImg },
  { name: "Didis", image: didisImg },
];

const OurStaff = () => (
  <div className="py-20">
    <div className="container mx-auto px-4 lg:px-8">
      <SectionHeading tag="Our Team" title="The People Behind the Garden" description="Dedicated professionals committed to making a difference in children's lives." />
      <div className="grid sm:grid-cols-2 gap-8">
        {staffGroups.map((group, i) => (
          <motion.div key={group.name} {...bloomWithDelay(i * 0.1)} className="text-center group">
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-4 border-2 border-primary/20 group-hover:border-primary transition-colors">
              <img src={group.image} alt={group.name} className="w-full h-full object-cover object-center" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground">{group.name}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default OurStaff;
