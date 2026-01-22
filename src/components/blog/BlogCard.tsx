import { Blog } from '@/types/blog';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
  onClick: (blog: Blog) => void;
  index?: number;
}

const BlogCard = ({ blog, onClick, index = 0 }: BlogCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onClick(blog)}
      className="group cursor-pointer bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[16/10] bg-secondary overflow-hidden">
        {blog.imageUrl ? (
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="font-serif text-4xl text-primary/30">{blog.title[0]}</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
            {blog.category}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {blog.readTime} min read
          </span>
        </div>
        
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {blog.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {blog.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-medium text-primary">{blog.author[0]}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{blog.author}</p>
              <p className="text-xs text-muted-foreground">{format(blog.createdAt, 'MMM d, yyyy')}</p>
            </div>
          </div>
          
          <span className="text-primary flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Read <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;
