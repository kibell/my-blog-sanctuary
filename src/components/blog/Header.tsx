import { motion } from 'framer-motion';
import { PenLine, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onAddBlog: () => void;
}

const Header = ({ onAddBlog }: HeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-2xl font-bold text-foreground">The Journal</span>
        </div>

        <Button
          onClick={onAddBlog}
          className="bg-primary hover:bg-primary/90 shadow-soft"
        >
          <PenLine className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>
    </motion.header>
  );
};

export default Header;
