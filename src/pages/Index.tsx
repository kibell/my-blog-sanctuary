import { useState, useMemo } from 'react';
import { Blog, Category, SortOption } from '@/types/blog';
import { sampleBlogs } from '@/data/sampleBlogs';
import Header from '@/components/blog/Header';
import FeaturedBlog from '@/components/blog/FeaturedBlog';
import BlogFilters from '@/components/blog/BlogFilters';
import BlogCard from '@/components/blog/BlogCard';
import BlogDetail from '@/components/blog/BlogDetail';
import AddBlogModal from '@/components/blog/AddBlogModal';
import { motion } from 'framer-motion';

const Index = () => {
  const [blogs, setBlogs] = useState<Blog[]>(sampleBlogs);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const featuredBlog = useMemo(() => {
    return blogs.find((blog) => blog.isFeatured) || blogs[0];
  }, [blogs]);

  const filteredAndSortedBlogs = useMemo(() => {
    let filtered = blogs.filter((blog) => blog.id !== featuredBlog?.id);

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((blog) => blog.category === selectedCategory);
    }

    return filtered.sort((a, b) => {
      switch (sortOption) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
  }, [blogs, selectedCategory, sortOption, featuredBlog]);

  const handleAddBlog = (blogData: Omit<Blog, 'id' | 'createdAt'>) => {
    const newBlog: Blog = {
      ...blogData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    
    // If the new blog is featured, unfeature others
    if (newBlog.isFeatured) {
      setBlogs(prev => prev.map(b => ({ ...b, isFeatured: false })));
    }
    
    setBlogs((prev) => [newBlog, ...prev]);
  };

  const handleBlogClick = (blog: Blog) => {
    setSelectedBlog(blog);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedBlog) {
    return (
      <div className="min-h-screen bg-background">
        <Header onAddBlog={() => setIsAddModalOpen(true)} />
        <main className="container mx-auto px-4 py-12">
          <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlog(null)} />
        </main>
        <AddBlogModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddBlog}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onAddBlog={() => setIsAddModalOpen(true)} />
      
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Stories & <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover thoughtful articles on technology, design, lifestyle, and more from our community of writers.
          </p>
        </motion.div>

        {/* Featured Blog */}
        {featuredBlog && (
          <FeaturedBlog blog={featuredBlog} onClick={handleBlogClick} />
        )}

        {/* Filters */}
        <BlogFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedBlogs.map((blog, index) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onClick={handleBlogClick}
              index={index}
            />
          ))}
        </div>

        {filteredAndSortedBlogs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-muted-foreground">
              No posts found in this category.
            </p>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="font-serif text-lg">The Journal</p>
          <p className="text-sm mt-2">© 2024 All rights reserved.</p>
        </div>
      </footer>

      <AddBlogModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddBlog}
      />
    </div>
  );
};

export default Index;
