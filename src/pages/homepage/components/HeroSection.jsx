import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background 3D Shape */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 hero-shape opacity-30 floating"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 hero-shape opacity-20 floating-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 hero-shape opacity-25 floating-slow"></div>
      </div>

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-hero"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-border rounded-full px-6 py-3 mb-8 shadow-modern">
            <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"></div>
            <span className="text-sm font-body font-semibold text-foreground">
              Available for new opportunities
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-fluid-5xl lg:text-fluid-5xl font-heading font-black text-foreground mb-8 leading-tight">
            Full Stack Developer
            <br />
            <span className="text-gradient">Building the Future</span>
          </h1>

          {/* Subtitle */}
          <p className="text-fluid-xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
            Experienced developer specializing in React, Node.js, and cloud solutions. 
            Creating scalable web applications with modern technologies and exceptional user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link
              to="/projects"
              className="btn-primary group"
            >
              <span>View My Work</span>
              <Icon name="ArrowRight" size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            
            <Link
              to="/contact"
              className="btn-secondary group"
            >
              <span>Get In Touch</span>
              <Icon name="Mail" size={20} className="ml-2 group-hover:scale-110 transition-transform duration-300" />
            </Link>
          </div>

          {/* Tech Stack */}
          <div className="mb-16">
            <p className="text-sm font-body font-medium text-muted-foreground mb-6">
              Technologies I work with
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'React', icon: 'Code' },
                { name: 'Node.js', icon: 'Server' },
                { name: 'TypeScript', icon: 'FileText' },
                { name: 'AWS', icon: 'Cloud' },
                { name: 'MongoDB', icon: 'Database' },
                { name: 'PostgreSQL', icon: 'Database' }
              ].map((tech, index) => (
                <div
                  key={tech.name}
                  className="flex items-center space-x-2 bg-white/40 backdrop-blur-sm border border-border rounded-2xl px-4 py-2 shadow-modern hover-lift"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon name={tech.icon} size={16} className="text-primary" />
                  <span className="text-sm font-body font-medium text-foreground">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-gradient mb-2">5+</div>
              <div className="text-sm font-body text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-gradient mb-2">150+</div>
              <div className="text-sm font-body text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-gradient mb-2">50+</div>
              <div className="text-sm font-body text-muted-foreground">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs font-body text-muted-foreground">Scroll to explore</span>
          <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl floating opacity-60"></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl floating-delayed opacity-60"></div>
      <div className="absolute top-1/3 right-10 w-8 h-8 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl floating-slow opacity-60"></div>
    </section>
  );
};

export default HeroSection;