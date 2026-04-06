import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { bloomWithDelay } from "@/lib/motion";
import { useQuery } from "@tanstack/react-query";
import { getArticles, getStrapiMedia } from "@/lib/strapi";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";

const Blog = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["articles"],
    queryFn: getArticles,
  });

  const posts = data?.data || [];

  return (
    <div className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Blog" title="News & Updates" description="Stories, updates, and moments from Orchid Garden Nepal." />
        
        {isLoading ? (
          <div className="max-w-2xl mx-auto flex flex-col gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/40">
                <div className="p-4 flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="w-full h-[400px] sm:h-[500px]" />
                <div className="p-4">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold mb-2">Could not load articles</h3>
            <p className="text-muted-foreground">Please ensure the Strapi CMS is running locally.</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold mb-2">No articles found</h3>
            <p className="text-muted-foreground">Check back later for new updates.</p>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto flex flex-col gap-8">
            {posts.map((post, i) => (
              <motion.article key={post.id} {...bloomWithDelay(i * 0.1)} className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/40 hover:shadow-md transition-all duration-300">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">OG</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Orchid Garden Nepal</h4>
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                      {post.category && ` • ${post.category.name}`}
                    </span>
                  </div>
                </div>

                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="overflow-hidden">
                    {post.coverImage ? (
                      <img 
                        src={getStrapiMedia(post.coverImage.url) || ""} 
                        alt={post.coverImage.alternativeText || post.title} 
                        className="w-full h-[400px] sm:h-[500px] object-cover" 
                      />
                    ) : (
                      <div className="w-full h-64 bg-muted flex items-center justify-center">
                        <span className="text-muted-foreground">No image</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 pt-4">
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2 hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed max-w-none">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
                
                <div className="p-4 pt-0 flex items-center gap-6 text-muted-foreground border-t border-border/40 mt-4">
                  <button className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors py-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                    Like
                  </button>
                  <Link to={`/blog/${post.slug}`} className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors py-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
                    Comment
                  </Link>
                  <button className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors py-3 ml-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
                    Share
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
