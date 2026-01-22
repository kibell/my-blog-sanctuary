import { Category, CATEGORIES, SortOption } from '@/types/blog';
import { motion } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowDownAZ, ArrowUpAZ, CalendarDays, Filter } from 'lucide-react';

interface BlogFiltersProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const BlogFilters = ({
  selectedCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
}: BlogFiltersProps) => {
  const sortOptions: { value: SortOption; label: string; icon: React.ReactNode }[] = [
    { value: 'newest', label: 'Newest First', icon: <CalendarDays className="w-4 h-4" /> },
    { value: 'oldest', label: 'Oldest First', icon: <CalendarDays className="w-4 h-4" /> },
    { value: 'title-asc', label: 'Title A-Z', icon: <ArrowDownAZ className="w-4 h-4" /> },
    { value: 'title-desc', label: 'Title Z-A', icon: <ArrowUpAZ className="w-4 h-4" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8 p-4 bg-card rounded-xl shadow-soft"
    >
      <div className="flex items-center gap-3">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <Select value={sortOption} onValueChange={(value) => onSortChange(value as SortOption)}>
        <SelectTrigger className="w-[180px] bg-secondary border-0">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <span className="flex items-center gap-2">
                {option.icon}
                {option.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </motion.div>
  );
};

export default BlogFilters;
