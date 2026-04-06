import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { bloomTransition } from "@/lib/motion";
import heroImg from "@/assets/founder.png";

const About = () => {
  return (
    <div>
      <section className="relative py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...bloomTransition} className="space-y-6">
              <SectionHeading tag="About Us" title="Our Story" center={false} />
              <div className="space-y-4 text-muted-foreground leading-[1.8] text-base lg:pr-8">
                <p>Orchid Garden Nepal is a non-profit and non-governmental organization with the basic aim of providing and protecting the rights, welfare and health of discriminated and the deprived children of Nepal. The sole purpose of the Orchid Garden Nepal (OGN) is to provide care and a quality education for all who come here; to help these children grow, learn, discover but most importantly, to be a normal kid.</p>
                <p>The Garden is a day care center, early elementary school, and day hostel for children ages 6 months to 9 years old belonging to parents or single mothers/fathers dealing with issues of addiction, abuse, and neglect. At OGN our children are provided a well-rounded and multi-faceted educational experience that encourages creativity and self-discovery.</p>
                <p>Orchid Garden Nepal is a community with the ultimate goal of creating a self-sustaining environment for our children. This family fosters independent individuals who can one day contribute to Nepal and the world at large.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img src={heroImg} alt="Orchid Garden Nepal children" className="rounded-[3rem] shadow-soft w-full h-[400px] object-cover" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
