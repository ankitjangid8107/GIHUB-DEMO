import React, { useEffect } from 'react';
import Header from '../../components/ui/Header';
import SEO from '../../components/SEO';
import { usePageLoad } from '../../utils/usePerformance';
import Icon from '../../components/AppIcon';
import HeroSection from './components/HeroSection';
import FeaturedProjects from './components/FeaturedProjects';
import BlogSection from './components/BlogSection';
import SkillsVisualization from './components/SkillsVisualization';
import TestimonialsSection from './components/TestimonialsSection';
import ContactCTA from './components/ContactCTA';

const Homepage = () => {
  // Performance monitoring
  usePageLoad('Homepage');

  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleSmoothScroll = (e) => {
      const target = e?.target?.getAttribute('href');
      if (target && target?.startsWith('#')) {
        e?.preventDefault();
        const element = document.querySelector(target);
        if (element) {
          element?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    // Add event listeners for smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links?.forEach(link => {
      link?.addEventListener('click', handleSmoothScroll);
    });

    // Cleanup event listeners
    return () => {
      links?.forEach(link => {
        link?.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <>
      <SEO 
        title="Full Stack Developer"
        description="Experienced Full Stack Developer specializing in React, Node.js, and cloud solutions. Building scalable web applications with modern technologies and best practices."
        keywords={["React", "Node.js", "JavaScript", "TypeScript", "AWS", "MongoDB", "PostgreSQL"]}
        ogUrl="https://ankitjangid.dev"
      />
      <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-indigo-50/30">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="pt-20 lg:pt-24">
          {/* Hero Section */}
          <HeroSection />

          {/* Floating Stats Section */}
          <section className="py-16 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Download Stats */}
                <div className="stat-card floating">
                  <div className="stat-number">2.5M+</div>
                  <div className="stat-label">Downloads</div>
                  <div className="mt-4 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center">
                      <Icon name="Download" size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Collaboration Tools */}
                <div className="stat-card floating-delayed">
                  <div className="stat-number">150+</div>
                  <div className="stat-label">Projects Delivered</div>
                  <div className="mt-4 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center">
                      <Icon name="Users" size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* User Join Counter */}
                <div className="stat-card floating-slow">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Happy Clients</div>
                  <div className="mt-4 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center">
                      <Icon name="Heart" size={24} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Projects Section */}
          <FeaturedProjects />

          {/* Skills Visualization Section */}
          <SkillsVisualization />

          {/* Blog Section */}
          <BlogSection />

          {/* Testimonials & Recognition Section */}
          <TestimonialsSection />

          {/* Contact CTA Section */}
          <ContactCTA />
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-foreground to-foreground/95 text-background py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {/* Brand Section */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-modern">
                    <span className="text-white font-heading font-bold text-xl">AJ</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-background">
                      Ankit Jangid
                    </h3>
                    <p className="text-sm text-background/80 font-body">
                      Full Stack Developer
                    </p>
                  </div>
                </div>
                <p className="text-background/70 font-body leading-relaxed max-w-lg">
                  Crafting digital experiences that blend cutting-edge technology with intuitive design. 
                  Transforming ideas into scalable, high-performance web applications.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-heading font-bold text-background mb-6">
                  Quick Links
                </h4>
                <ul className="space-y-3 font-body">
                  <li>
                    <a href="/about" className="text-background/70 hover:text-background transition-colors duration-300">
                      About Me
                    </a>
                  </li>
                  <li>
                    <a href="/projects" className="text-background/70 hover:text-background transition-colors duration-300">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="/blog" className="text-background/70 hover:text-background transition-colors duration-300">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/resume" className="text-background/70 hover:text-background transition-colors duration-300">
                      Resume
                    </a>
                  </li>
                  <li>
                    <a href="/contact" className="text-background/70 hover:text-background transition-colors duration-300">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-heading font-bold text-background mb-6">
                  Get in Touch
                </h4>
                <ul className="space-y-3 font-body text-background/70">
                  <li className="flex items-center space-x-3">
                    <Icon name="Mail" size={16} />
                    <span>ankit@example.com</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Icon name="Phone" size={16} />
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Icon name="MapPin" size={16} />
                    <span>Available Worldwide</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-background/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between">
              <p className="text-background/60 font-body text-sm">
                © {new Date()?.getFullYear()} Ankit Jangid. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 sm:mt-0">
                <a 
                  href="https://linkedin.com/in/ankitjangid" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-background/60 hover:text-background transition-colors duration-300"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/ankitjangid" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-background/60 hover:text-background transition-colors duration-300"
                >
                  GitHub
                </a>
                <a 
                  href="https://twitter.com/ankitjangid" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-background/60 hover:text-background transition-colors duration-300"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Homepage;