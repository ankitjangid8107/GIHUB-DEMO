import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import SEO from '../../components/SEO';
import LoadingSpinner from '../../components/LoadingSpinner';
import { usePageLoad } from '../../utils/usePerformance';
import Icon from '../../components/AppIcon';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Performance monitoring
  usePageLoad('Blog');

  // Mock blog data - in a real app, this would come from an API
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable React Applications with Modern Patterns",
      excerpt: "Learn how to structure React applications for scalability using modern patterns like compound components, render props, and custom hooks.",
      content: "Full article content would go here...",
      category: "React",
      tags: ["React", "JavaScript", "Architecture"],
      author: "Ankit Jangid",
      publishedAt: "2024-01-15",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Node.js Performance Optimization Techniques",
      excerpt: "Discover advanced techniques to optimize Node.js applications for better performance and scalability.",
      content: "Full article content would go here...",
      category: "Node.js",
      tags: ["Node.js", "Performance", "Backend"],
      author: "Ankit Jangid",
      publishedAt: "2024-01-10",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "AWS Lambda Best Practices for Serverless Applications",
      excerpt: "Explore best practices for building efficient and cost-effective serverless applications with AWS Lambda.",
      content: "Full article content would go here...",
      category: "Cloud",
      tags: ["AWS", "Lambda", "Serverless"],
      author: "Ankit Jangid",
      publishedAt: "2024-01-05",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 4,
      title: "TypeScript Tips and Tricks for Better Code Quality",
      excerpt: "Master TypeScript with these advanced tips and tricks to write more maintainable and type-safe code.",
      content: "Full article content would go here...",
      category: "TypeScript",
      tags: ["TypeScript", "JavaScript", "Best Practices"],
      author: "Ankit Jangid",
      publishedAt: "2023-12-28",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 5,
      title: "Database Design Patterns for Modern Applications",
      excerpt: "Learn essential database design patterns that will help you build robust and scalable applications.",
      content: "Full article content would go here...",
      category: "Database",
      tags: ["Database", "Design Patterns", "Architecture"],
      author: "Ankit Jangid",
      publishedAt: "2023-12-20",
      readTime: "15 min read",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop",
      featured: false
    }
  ];

  const categories = ['all', 'React', 'Node.js', 'TypeScript', 'Cloud', 'Database'];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts(blogPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading blog posts..." />
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Blog"
        description="Technical articles and insights about React, Node.js, TypeScript, and modern web development practices."
        keywords={["Blog", "Technical Articles", "Web Development", "React", "Node.js", "TypeScript"]}
        ogUrl="https://ankitjangid.dev/blog"
      />
      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-fluid-4xl font-heading font-bold text-foreground mb-6">
                Technical Blog
              </h1>
              <p className="text-fluid-lg text-muted-foreground max-w-3xl mx-auto">
                Insights, tutorials, and best practices for modern web development. 
                Sharing knowledge and experiences from building scalable applications.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-body font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground shadow-soft'
                        : 'bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {filteredPosts.filter(post => post.featured).length > 0 && (
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-fluid-2xl font-heading font-bold text-foreground mb-8">
                Featured Article
              </h2>
              {filteredPosts.filter(post => post.featured).map((post) => (
                <article key={post.id} className="group">
                  <Link to={`/blog/${post.id}`} className="block">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      <div className="relative overflow-hidden rounded-xl">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                            {post.category}
                          </span>
                          <span>{formatDate(post.publishedAt)}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="text-fluid-xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-sm">AJ</span>
                          </div>
                          <span className="text-sm text-muted-foreground">By {post.author}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-fluid-2xl font-heading font-bold text-foreground mb-8">
              {selectedCategory === 'all' ? 'All Articles' : `${selectedCategory} Articles`}
            </h2>
            
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  No articles found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.filter(post => !post.featured).map((post) => (
                  <article key={post.id} className="group">
                    <Link to={`/blog/${post.id}`} className="block">
                      <div className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-glass-lg transition-all duration-300 hover-lift">
                        <div className="relative overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                              {post.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{formatDate(post.publishedAt)}</span>
                            <span>{post.readTime}</span>
                          </div>
                          <h3 className="text-lg font-heading font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-xs">AJ</span>
                              </div>
                              <span className="text-sm text-muted-foreground">{post.author}</span>
                            </div>
                            <Icon name="ArrowRight" size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-fluid-2xl font-heading font-bold text-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get the latest articles and insights delivered to your inbox. 
              No spam, just valuable content about web development and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog; 