import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const BlogSection = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable React Applications",
      excerpt: "Learn how to structure React applications for scalability using modern patterns like compound components and custom hooks.",
      category: "React",
      readTime: "8 min read",
      publishedAt: "2024-01-15",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Node.js Performance Optimization",
      excerpt: "Discover advanced techniques to optimize Node.js applications for better performance and scalability.",
      category: "Node.js",
      readTime: "12 min read",
      publishedAt: "2024-01-10",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "AWS Lambda Best Practices",
      excerpt: "Explore best practices for building efficient and cost-effective serverless applications with AWS Lambda.",
      category: "Cloud",
      readTime: "10 min read",
      publishedAt: "2024-01-05",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      featured: false
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-fluid-3xl font-heading font-bold text-foreground mb-6">
            Latest <span className="text-gradient">Insights</span>
          </h2>
          <p className="text-fluid-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Sharing knowledge and experiences from building scalable applications. 
            Technical articles, tutorials, and industry insights.
          </p>
        </div>

        {/* Featured Blog Post */}
        {blogPosts.filter(post => post.featured).map((post) => (
          <div key={post.id} className="mb-16">
            <Link to={`/blog/${post.id}`} className="block">
              <div className="card-modern group overflow-hidden hover-lift">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  {/* Featured Image */}
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-0">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                        Featured
                      </span>
                      <span>{formatDate(post.publishedAt)}</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-2xl font-heading font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center space-x-2 text-primary font-body font-semibold group-hover:text-secondary transition-colors duration-300">
                      <span>Read Article</span>
                      <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}

        {/* Recent Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {blogPosts.filter(post => !post.featured).map((post, index) => (
            <div key={post.id} className="card-modern group overflow-hidden hover-lift">
              <Link to={`/blog/${post.id}`} className="block">
                {/* Post Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center space-x-2 text-primary font-body font-semibold text-sm group-hover:text-secondary transition-colors duration-300">
                    <span>Read More</span>
                    <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* View All Blog Posts CTA */}
        <div className="text-center">
          <Link
            to="/blog"
            className="btn-secondary group inline-flex items-center"
          >
            <span>View All Articles</span>
            <Icon name="ArrowRight" size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/3 left-0 w-48 h-48 bg-gradient-to-br from-secondary/5 to-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default BlogSection;