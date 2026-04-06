import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Users, BookOpen, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { bloomTransition, bloomWithDelay } from "@/lib/motion";
import heroImg from "@/assets/founder.png";
import { useQuery } from "@tanstack/react-query";
import { getArticles, getStrapiMedia } from "@/lib/strapi";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["articles"],
    queryFn: getArticles,
  });

  const recentPosts = data?.data?.slice(0, 3) || [];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...bloomTransition} className="space-y-6 order-2 lg:order-1">
              <span className="inline-block px-4 py-1.5 rounded-full bg-coral-light text-primary text-xs font-semibold uppercase tracking-wider">
                Since 2005
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
                Every child deserves a{" "}
                <span className="text-gradient-coral">garden to grow in</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Orchid Garden Nepal nurtures deprived children through education, care, and community — 
                fostering independent individuals who can contribute to Nepal and the world.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/support"><Heart size={18} className="mr-1" /> Support Us</Link>
                </Button>
                <Button variant="hero-outline" size="xl" asChild>
                  <Link to="/volunteering"><Users size={18} className="mr-1" /> Volunteer</Link>
                </Button>
              </div>
              <div className="flex gap-8 pt-4">
                {[
                  { num: "150+", label: "Smiles Daily" },
                  { num: "19+", label: "Years of Care" },
                  { num: "100%", label: "Community Funded" },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-2xl font-display font-bold text-primary">{stat.num}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative order-1 lg:order-2"
            >
              <div className="rounded-[3rem] overflow-hidden shadow-soft">
                <img src={heroImg} alt="Children playing at Orchid Garden Nepal" className="w-full h-[280px] md:h-[400px] lg:h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl p-4 shadow-soft border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm">Nurturing Nepal's Future</div>
                    <div className="text-xs text-muted-foreground">One child at a time</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading tag="Our Mission" title="What Drives Us" description="We believe every child deserves access to education, care, and a loving community." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: "Quality Education", desc: "A well-rounded, multi-faceted educational experience encouraging creativity." },
              { icon: Utensils, title: "Daily Nutrition", desc: "Nutritious meals every day to fuel growing minds and bodies." },
              { icon: Heart, title: "Loving Care", desc: "A safe family environment where children feel valued and supported." },
              { icon: Users, title: "Community", desc: "Creating a self-sustaining environment for independent individuals." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...bloomWithDelay(i * 0.1)}
                className="bg-card rounded-3xl p-6 shadow-soft hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-coral-light rounded-2xl flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading tag="Watch" title="See Our Impact" description="A glimpse into the lives we're changing every day at Orchid Garden Nepal." />
          <motion.div {...bloomTransition} className="max-w-4xl mx-auto">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-soft bg-muted">
              <iframe
                src="https://www.youtube.com/embed/JeNJTvo5Dp0"
                title="Orchid Garden Nepal"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading tag="Latest News" title="From Our Garden" description="Updates, stories, and moments from Orchid Garden Nepal." />
          
          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-3xl overflow-hidden shadow-soft">
                  <Skeleton className="w-full h-48" />
                  <div className="p-6">
                    <Skeleton className="h-4 w-1/4 mb-3" />
                    <Skeleton className="h-6 w-3/4 mb-4" />
                    <div className="space-y-2 mb-4">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : recentPosts.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {recentPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  {...bloomWithDelay(i * 0.1)}
                  className="bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300 group"
                >
                  <Link to={`/blog/${post.slug}`} className="block h-full">
                    <div className="overflow-hidden">
                      {post.coverImage ? (
                        <img 
                          src={getStrapiMedia(post.coverImage.url) || ""} 
                          alt={post.coverImage.alternativeText || post.title} 
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="w-full h-48 bg-muted flex items-center justify-center">
                          <span className="text-muted-foreground">No image</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        {post.category && (
                          <span className="text-xs font-semibold text-primary bg-coral-light px-2 py-0.5 rounded-full">
                            {post.category.name}
                          </span>
                        )}
                        <span className="text-xs text-primary font-medium">
                          {new Date(post.publishedAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                      <span className="text-sm font-semibold text-primary group-hover:underline inline-block">Read More →</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">More updates coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div {...bloomTransition} className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
              Join Our Garden of Hope
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed">
              Whether you donate, volunteer, or simply share our story — every act of kindness helps a child bloom.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="xl" asChild>
                <Link to="/support">Make a Donation</Link>
              </Button>
              <Button variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-full" asChild>
                <Link to="/volunteering">Become a Volunteer</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
