import { motion } from "framer-motion";
import { Leaf, Heart, Landmark, HandHeart, ShoppingCart, HelpCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bloomTransition, bloomWithDelay } from "@/lib/motion";
import { Link } from "react-router-dom";
import heroImg from "@/assets/garden.png";

const SupportUs = () => {
  return (
    <div>
      {/* Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Growing the Garden" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="bg-transparent px-10 py-8 rounded-xl flex flex-col items-center">
          <div className="flex flex-col items-center">
            <Leaf className="text-primary mb-3" size={40} />
            <h1 className="text-3xl md:text-5xl font-display font-medium text-primary">Growing the<br/>Garden</h1>
          </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <motion.div {...bloomTransition} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-light text-muted-foreground mb-8">
              Help us to let “our orchid garden grow…”
            </h2>
            <p className="text-lg text-foreground leading-relaxed mb-12">
              Since its conception in 2006, Orchid Garden Nepal has always dreamed big and wanted more for its children. Founder, Bina Basnet, has faced many set backs and obstacles in creating an environment for whom she calls her “little orchids,” to thrive. Despite the difficulties in creating a fully operational daycare and school up through grade two, OGN has overcome its challenges. The school is now quickly outgrowing itself and the need for expansion becomes more pressing each year. In an effort to make Bina’s dreams of a fully staffed residential campus grades K-10 a reality, it has become the mission of OGN to further “Grow our Orchid Garden.”
            </p>
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="w-32 h-40 bg-white border-2 border-primary rounded-[2rem] flex flex-col items-center justify-center relative shadow-xl overflow-hidden pt-4">
                  <Heart size={56} className="text-primary" fill="currentColor" />
                  <div className="absolute bottom-[-10px] w-16 h-16 bg-white border-t-2 border-l-2 border-primary rotate-45"></div>
                </div>
              </div>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  In 2014 a comprehensive capital campaign begins with the ultimate goal of raising enough money to acquire ownership of land, cover costs of labor and construction, and provide initial seed money to operate this school. Although there is a pressing need for sponsorships and educational costs, OGN recognizes that ultimately it can only fulfill its mission and dream if it takes responsibility of its own future; but we need your help.
                </p>
                <p>
                  While OGN, its board, and staff work today to create a detailed plan for expansion over the next 5-20 years, we are asking for you to consider donating to this cause. These donations will help our garden to flourish and our children to truly blossom into the future leaders and role models of Nepal. If interested in participating in our fundraising campaign fiscally please click the donate button below and follow along with the instructions provided. Your donations will be processed through Mountain Fund, an organization that addresses poverty related issues in Nepal, and works directly with OGN.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ways to support */}
      <section className="py-20 bg-muted/50 border-t border-border">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display text-muted-foreground font-light mb-16">
            Please, read more about ways to support us
          </h2>

          <div className="space-y-16">
            {/* Sponsoring */}
            <motion.div {...bloomWithDelay(0.1)} className="flex flex-col md:flex-row gap-6 border-b border-border/50 pb-12">
              <div className="mt-1">
                <User size={36} className="text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-display text-muted-foreground mb-4">Sponsering</h3>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    By visiting this page you are one step closer to drastically altering a child’s life for the better — and for that we thank you. Orchid Garden Nepal provides quality care and education for the underserved children and families of Kathmandu almost entirely with the help of sponsors, hopefully like you. Please find the details of sponsorship below.
                  </p>
                  <p>
                    The cost of sponsorship for one child currently in attendance at Orchid Garden Nepal in nursery – kindergarten is $100 a year. This price covers the cost of education and food.
                  </p>
                  <p>
                    To sponsor a child in grades 1 – 2 currently at Orchid Garden Nepal the cost is $390/300 Euro.
                  </p>
                  <p>
                    Sponsorship for children who have gone beyond studies in grade two at Orchid Garden Nepal to private schools in Kathmandu is $500 a year with a year. This price covers the cost of education, food, and in almost all cases lodging in academic hostels. Lodging of this nature is necessary due to poor family and home-life conditions for the given child.
                  </p>
                  <p>
                    When sponsoring a child it is important to know that you are committing to supporting this child from whatever age you begin the sponsorship until the end of their schooling (grade 12). There is no set price from nursery – grade 12. Each child’s situation is unique and is subject to change at any given time. Upon being matched up with a child, you will receive their profile and find out more about their personal situation. You will then be able to more fully understand their need in the coming years.
                  </p>
                  
                  <h4 className="font-bold text-foreground mt-6 mb-2">Download Application form</h4>
                  <p>
                    If interested in sponsoring one or more children, please fill out the downloadable application below and return to <a href="mailto:orchid.garden.np@gmail.com" className="text-primary hover:underline font-medium">orchid.garden.np@gmail.com</a> to begin the sponsoring process. If you have any further questions or concerns please contact us at the above email address or you may contact founder, Bina Basnet, directly at <a href="mailto:orchid.garden.np@gmail.com" className="text-primary hover:underline font-medium">orchid.garden.np@gmail.com</a>.
                  </p>

                  <h4 className="font-bold text-foreground mt-6 mb-2">Application form for sponsors</h4>
                  <p>
                    <a href="https://orchidgardennepal.wordpress.com/wp-content/uploads/2012/11/sponsorship_application1.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Sponsorship Application</a>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Donations */}
            <motion.div {...bloomWithDelay(0.2)} className="flex flex-col md:flex-row gap-6 border-b border-border/50 pb-12">
              <div className="mt-1">
                <Landmark size={36} className="text-muted-foreground" />
              </div>
              <div className="w-full">
                <h3 className="text-xl font-display text-muted-foreground mb-4">Donations to our bank accounts</h3>
                <p className="text-sm font-medium text-muted-foreground mb-8 leading-relaxed max-w-3xl">
                  To keep it simple and clear it is better to making a European version in € connected to the Dutch account and American ( rest of the world) version in $ connected to the Nepal account.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-1">
                    <h4 className="font-bold text-foreground text-sm">The Dutch account nr is:</h4>
                    <p className="text-muted-foreground text-sm">NL32INGB 0003 333 625</p>
                    <p className="text-muted-foreground text-sm">BIC / SWIFT code INGBNL2A</p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-foreground text-sm">The Nepal account nr is:</h4>
                    <p className="text-muted-foreground text-sm">Nepal Credit Commerce Bank Ltd (address KTM Main Branch Bagbazar)</p>
                    <p className="text-muted-foreground text-sm">003003000200611C</p>
                    <p className="text-muted-foreground text-sm">BIC / SWIFT code NBOCNPKA</p>
                  </div>
                </div>

                <Button variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none py-6 px-8 mt-6" asChild>
                  <a href="#">
                    <ShoppingCart size={20} className="mr-2" /> DONATE HERE
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Volunteering */}
            <motion.div {...bloomWithDelay(0.3)} className="flex flex-col sm:flex-row gap-6 border-b border-border/50 pb-12">
              <div className="mt-1">
                <HandHeart size={36} className="text-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-display text-muted-foreground mb-3">Volunteering</h3>
                <Link to="/volunteering" className="text-primary hover:underline text-sm font-medium">Read more about ways to volunteer</Link>
              </div>
            </motion.div>

            {/* Fundraising */}
            <motion.div {...bloomWithDelay(0.4)} className="flex flex-col sm:flex-row gap-6 border-b border-border/50 pb-12">
              <div className="mt-1">
                <Heart size={36} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-display text-muted-foreground mb-3">Help us with fundraising</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  Or, if you are interested in finding out how you can become further involved with out fundraising campaign please email us at <a href="mailto:ogn.iaboard@gmail.com" className="text-primary hover:underline">ogn.iaboard@gmail.com</a>.
                </p>
              </div>
            </motion.div>

            {/* Question */}
            <motion.div {...bloomWithDelay(0.5)} className="flex flex-col sm:flex-row gap-6">
              <div className="mt-1">
                <HelpCircle size={36} className="text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-display text-muted-foreground border-b border-border/50 pb-4 mb-4">Question considering OGN</h3>
                <p className="text-muted-foreground text-sm">
                  If there any queries then please contact us at <a href="mailto:orchid.garden.np@gmail.com" className="text-primary hover:underline">orchid.garden.np@gmail.com</a>
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default SupportUs;
