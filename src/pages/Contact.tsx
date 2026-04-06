import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { bloomTransition } from "@/lib/motion";

const Contact = () => (
  <div className="py-20">
    <div className="container mx-auto px-4 lg:px-8">
      <SectionHeading tag="Contact" title="Get in Touch" description="We'd love to hear from you. Reach out with questions, ideas, or just to say hello." />
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <motion.form {...bloomTransition} className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Name</label>
            <input type="text" placeholder="Your name" className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input type="email" placeholder="your@email.com" className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
            <input type="text" placeholder="How can we help?" className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Message</label>
            <textarea rows={5} placeholder="Your message..." className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" />
          </div>
          <Button variant="hero" size="lg" className="w-full">Send Message</Button>
        </motion.form>

        <motion.div {...bloomTransition} className="space-y-6">
          {[
            { icon: MapPin, title: "Address", text: "Kaldhara Marg\nKathmandu 44600, Nepal" },
            { icon: Phone, title: "Phone", text: "+977 1-4XXXXXX" },
            { icon: Mail, title: "Email", text: "info@orchidgardennepal.org" },
            { icon: Clock, title: "Hours", text: "Sun–Fri: 9:00 AM – 5:00 PM\nSaturday: Closed" },
          ].map(item => (
            <div key={item.title} className="flex gap-4 bg-card rounded-2xl p-5 shadow-soft">
              <div className="w-10 h-10 bg-coral-light rounded-xl flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{item.text}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden shadow-soft h-56">
            <iframe
              src="https://maps.google.com/maps?q=Orchid%20Garden%20Nepal,%20Kaldhara%20Marg,%20Kathmandu&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              title="Map"
            />
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default Contact;
