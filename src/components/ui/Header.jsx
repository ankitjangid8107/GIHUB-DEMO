import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'About', path: '/about', icon: 'User' },
    { name: 'Projects', path: '/projects', icon: 'FolderOpen' },
    { name: 'Blog', path: '/blog', icon: 'BookOpen' },
    { name: 'Resume', path: '/resume', icon: 'FileText' },
    { name: 'Contact', path: '/contact', icon: 'Mail' },
  ];

  const isActivePath = (path) => {
    return location.pathname === path || (path === '/homepage' && location.pathname === '/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-header transition-all duration-500 ${
        isScrolled 
          ? 'glass-nav shadow-glass' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link 
            to="/homepage" 
            className="flex items-center space-x-3 hover-lift focus-ring rounded-2xl p-2"
            onClick={closeMenu}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-modern">
                <span className="text-white font-heading font-bold text-xl">AJ</span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full animate-pulse-slow"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-heading font-bold text-gradient">
                Ankit Jangid
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                Full Stack Developer
              </p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Icon name="Search" size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search portfolio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-2xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
              />
            </form>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`px-4 py-3 rounded-2xl font-body font-medium transition-all duration-300 flex items-center space-x-2 hover-lift focus-ring ${
                  isActivePath(item?.path)
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-modern'
                    : 'text-foreground hover:bg-white/60 hover:text-primary backdrop-blur-sm'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.name}</span>
              </Link>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button
                variant="outline"
                size="sm"
                iconName="ExternalLink"
                iconPosition="right"
                className="hover-lift bg-white/60 backdrop-blur-sm border-border"
                onClick={() => window.open('/admin-dashboard', '_blank')}
              >
                Admin Panel
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-3 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all duration-300 focus-ring"
              aria-label="Toggle menu"
            >
              <Icon 
                name={isMenuOpen ? 'X' : 'Menu'} 
                size={24} 
                className="transition-transform duration-300"
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden transition-all duration-500 overflow-hidden ${
            isMenuOpen 
              ? 'max-h-96 opacity-100 pb-6' :'max-h-0 opacity-0'
          }`}
        >
          {/* Mobile Search */}
          <div className="mb-6">
            <form onSubmit={handleSearch} className="relative">
              <Icon name="Search" size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search portfolio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-2xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
              />
            </form>
          </div>

          <nav className="flex flex-col space-y-3">
            {navigationItems?.map((item, index) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={closeMenu}
                className={`px-4 py-4 rounded-2xl font-body font-medium transition-all duration-300 flex items-center space-x-3 hover-lift focus-ring ${
                  isActivePath(item?.path)
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-modern'
                    : 'text-foreground hover:bg-white/60 hover:text-primary backdrop-blur-sm'
                }`}
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animation: isMenuOpen ? 'slideUp 0.3s ease-out forwards' : 'none'
                }}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.name}</span>
              </Link>
            ))}
            
            {/* Mobile CTA */}
            <div className="pt-4 border-t border-border/30">
              <Button
                variant="outline"
                fullWidth
                iconName="ExternalLink"
                iconPosition="right"
                className="bg-white/60 backdrop-blur-sm border-border"
                onClick={() => {
                  window.open('/admin-dashboard', '_blank');
                  closeMenu();
                }}
              >
                Admin Panel
              </Button>
            </div>
          </nav>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1]"
          onClick={closeMenu}
        />
      )}
    </header>
  );
};

export default Header;