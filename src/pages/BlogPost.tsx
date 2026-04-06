import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getArticleBySlug, getStrapiMedia } from "@/lib/strapi";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { MoveLeft } from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const { data: article, isLoading, error } = useQuery({
    queryKey: ["article", slug],
    queryFn: () => getArticleBySlug(slug!),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="py-20 container mx-auto px-4 lg:px-8 max-w-4xl">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-10 w-3/4 mb-8" />
        <Skeleton className="h-96 w-full rounded-xl mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="py-20 container mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-2xl font-semibold mb-4 text-foreground">Article not found</h2>
        <p className="text-muted-foreground mb-8">The blog post you are looking for does not exist or has been removed.</p>
        <Link to="/blog" className="text-primary hover:underline font-medium inline-flex items-center gap-2">
          <MoveLeft size={16} /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 container mx-auto px-4 lg:px-8 max-w-4xl"
    >
      <Link to="/blog" className="text-primary hover:underline font-medium inline-flex items-center gap-2 mb-8">
        <MoveLeft size={16} /> Back to Blog
      </Link>
      
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          {article.category && (
            <span className="text-xs font-semibold text-primary bg-coral-light px-3 py-1 rounded-full">
              {article.category.name}
            </span>
          )}
          <span className="text-sm text-muted-foreground">
            {new Date(article.publishedAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
          {article.title}
        </h1>
      </div>

      {article.coverImage && (
        <div className="mb-12 rounded-2xl overflow-hidden shadow-soft">
          <img 
            src={getStrapiMedia(article.coverImage.url) || ""} 
            alt={article.coverImage.alternativeText || article.title} 
            className="w-full max-h-[500px] object-cover"
          />
        </div>
      )}

      <div 
        className="prose prose-lg max-w-none text-muted-foreground"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </motion.article>
  );
}
