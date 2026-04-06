import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { bloomTransition } from "@/lib/motion";
import volunteerHero from "@/assets/volunteer-hero.jpg";
import { Quote, X } from "lucide-react";
import { Testimonial } from "@/types/blog";
import { getTestimonials } from "@/lib/strapi";
import { useQuery } from "@tanstack/react-query";

const Volunteering = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/7c49cfbf086899da7f49c24e770524ff", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
          setSubmitStatus('success');
          form.reset();
      } else {
          setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const { data: testimonialsData, isLoading, error } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials
  });

  const testimonials = testimonialsData?.data || [];

  // Helper to determine if we should show 'read more'
  const isLong = (text: string) => text.length > 180;

  return (
    <div className="overflow-x-hidden">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={volunteerHero} alt="Volunteering" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.div {...bloomTransition} className="max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider">Volunteer</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Share Your Skills, Change a Life</h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">Join our global community of volunteers making a real difference in the lives of Nepal's children.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/50 overflow-hidden relative">
        <div className="container mx-auto px-4 lg:px-8 mb-12">
          <SectionHeading tag="Testimonials" title="Voices from the Garden" description="Hear from volunteers who've experienced the magic of Orchid Garden Nepal." />
        </div>
        
        {/* Infinite Carousel */}
        <div className="relative w-full flex flex-col justify-center min-h-[350px]">
            {/* Fade gradients on edges for a smoother look */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-muted/50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-muted/50 to-transparent z-10 pointer-events-none"></div>

            {isLoading ? (
              <div className="flex gap-6 w-full px-6 pb-6 overflow-hidden">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-[300px] md:w-[450px] h-[320px] flex-shrink-0 bg-card rounded-3xl p-8 shadow-soft animate-pulse flex flex-col">
                    <div className="w-12 h-12 bg-muted rounded-full mb-4"></div>
                    <div className="space-y-3 flex-1 pt-4">
                      <div className="h-4 bg-muted rounded w-full"></div>
                      <div className="h-4 bg-muted rounded w-5/6"></div>
                      <div className="h-4 bg-muted rounded w-4/6"></div>
                    </div>
                    <div className="mt-8 space-y-2">
                       <div className="h-5 bg-muted rounded w-1/3"></div>
                       <div className="h-3 bg-muted rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center text-muted-foreground w-full py-12">Failed to load testimonials.</div>
            ) : testimonials.length === 0 ? (
              <div className="text-center text-muted-foreground w-full py-12">No testimonials available.</div>
            ) : (
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ ease: "linear", duration: 80, repeat: Infinity }}
                className="flex gap-6 w-max px-6 pb-6"
              >
                {/* Duplicate array for seamless looping */}
                {[...testimonials, ...testimonials].map((testimonial, idx) => (
                  <div 
                    key={`${testimonial.id}-${idx}`} 
                    className="w-[300px] md:w-[450px] h-full min-h-[320px] flex-shrink-0 bg-card rounded-3xl p-8 shadow-soft flex flex-col transition-all hover:shadow-soft-hover"
                  >
                    <Quote size={32} className="text-primary/20 mb-4 flex-shrink-0" />
                    
                    <div className="flex-1 flex flex-col">
                      <p className="text-foreground leading-relaxed italic text-sm md:text-base line-clamp-4">
                        "{testimonial.remarks}"
                      </p>
                      {isLong(testimonial.remarks) && (
                        <button 
                          onClick={() => setSelectedTestimonial(testimonial)} 
                          className="text-primary text-sm font-semibold hover:underline self-start mt-2 mb-4"
                        >
                          Read full story...
                        </button>
                      )}
                    </div>

                    <div className="mt-auto pt-4">
                      <div className="font-display font-bold text-foreground text-lg">{testimonial.name}</div>
                      {(testimonial.role || testimonial.institution) && (
                        <div className="text-sm font-medium text-primary mt-1">
                          {[testimonial.role, testimonial.institution].filter(Boolean).join(", ")}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading tag="Apply" title="Become a Volunteer" description="Fill out the form below and we'll get back to you within 48 hours." />
          <motion.form {...bloomTransition} className="max-w-xl mx-auto space-y-5" onSubmit={handleSubmit}>
            <FormInput name="name" label="Full Name" type="text" placeholder="Your full name" required />
            <FormInput name="email" label="Email" type="email" placeholder="your@email.com" required />
            <FormInput name="phone" label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
            <FormInput name="dates" label="Preferred Dates" type="text" placeholder="e.g., June 2026 — August 2026" required />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message / Motivation</label>
              <textarea name="message" rows={4} placeholder="Tell us why you'd like to volunteer..." required className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" />
            </div>
            
            {submitStatus === 'success' && (
              <div className="p-4 bg-primary/20 text-primary-foreground rounded-2xl text-center">
                Thank you! Your application has been sent successfully.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 bg-destructive/20 text-destructive-foreground rounded-2xl text-center">
                Oops! Something went wrong. Please try again later.
              </div>
            )}
            
            <input type="hidden" name="_subject" value="New Volunteer Application" />
            <input type="hidden" name="_template" value="table" />
            
            <Button variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Testimonial Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedTestimonial(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-xl border border-border flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-border/50">
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">{selectedTestimonial.name}</h3>
                  {(selectedTestimonial.role || selectedTestimonial.institution) && (
                    <div className="text-sm font-medium text-primary mt-1">
                      {[selectedTestimonial.role, selectedTestimonial.institution].filter(Boolean).join(", ")}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setSelectedTestimonial(null)}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-border transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto">
                <Quote size={48} className="text-primary/10 mb-6" />
                <p className="text-foreground leading-relaxed italic text-lg whitespace-pre-line">
                  "{selectedTestimonial.remarks}"
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const FormInput = ({ label, type, placeholder, name, required }: { label: string; type: string; placeholder: string; name?: string; required?: boolean }) => (
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">{label}</label>
    <input name={name} required={required} type={type} placeholder={placeholder} className="w-full bg-card border-2 border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
  </div>
);

export default Volunteering;
