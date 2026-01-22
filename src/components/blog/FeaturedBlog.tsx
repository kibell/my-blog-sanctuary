import { Blog } from '@/types/blog';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Star } from 'lucide-react';

interface FeaturedBlogProps {
  blog: Blog;
  onClick: (blog: Blog) => void;
}

const FeaturedBlog = ({ blog, onClick }: FeaturedBlogProps) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <div className="flex items-center gap-2 mb-6">
        <Star className="w-5 h-5 text-accent fill-accent" />
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Featured Story</span>
      </div>
      
      <article
        onClick={() => onClick(blog)}
        className="group cursor-pointer grid md:grid-cols-2 gap-8 bg-card rounded-2xl overflow-hidden shadow-elevated hover:shadow-hover transition-all duration-300"
      >
        <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
          {blog.imageUrl ? (
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center">
              <span className="font-serif text-8xl text-primary-foreground/30">{blog.title[0]}</span>
            </div>
          )}
        </div>
        
        <div className="p-8 md:py-12 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary text-primary-foreground">
              {blog.category}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {blog.readTime} min read
            </span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
            {blog.title}
          </h2>
          
          <p className="text-muted-foreground text-lg mb-6 line-clamp-3">
            {blog.excerpt}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-medium text-primary">{blog.author[0]}</span>
              </div>
              <div>
                <p className="font-medium text-foreground">{blog.author}</p>
                <p className="text-sm text-muted-foreground">{format(blog.createdAt, 'MMMM d, yyyy')}</p>
              </div>
            </div>
            
            <span className="text-primary flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
              Read Article <ArrowRight className="w-5 h-5" />
            </span>
          </div>
        </div>
      </article>
    </motion.section>
  );
};

export default FeaturedBlog;
