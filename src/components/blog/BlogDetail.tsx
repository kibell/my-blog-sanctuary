import { Blog } from '@/types/blog';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlogDetailProps {
  blog: Blog;
  onBack: () => void;
}

const BlogDetail = ({ blog, onBack }: BlogDetailProps) => {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-8 hover:bg-secondary"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to all posts
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary text-primary-foreground">
          {blog.category}
        </span>

        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-6 mb-6 leading-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-lg font-medium text-primary">{blog.author[0]}</span>
            </div>
            <div>
              <p className="font-medium text-foreground">{blog.author}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {format(blog.createdAt, 'MMMM d, yyyy')}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {blog.readTime} min read
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-10"
      >
        {blog.imageUrl ? (
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full aspect-video object-cover rounded-2xl shadow-elevated"
          />
        ) : (
          <div className="w-full aspect-video bg-gradient-to-br from-primary via-primary/80 to-accent rounded-2xl shadow-elevated flex items-center justify-center">
            <span className="font-serif text-9xl text-primary-foreground/20">{blog.title[0]}</span>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="prose prose-lg max-w-none"
      >
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed font-medium">
          {blog.excerpt}
        </p>
        
        <div className="text-foreground leading-relaxed space-y-6">
          {blog.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 pt-8 border-t border-border"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-2xl font-medium text-primary">{blog.author[0]}</span>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Written by</p>
            <p className="font-serif text-xl font-semibold text-foreground">{blog.author}</p>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};

export default BlogDetail;
