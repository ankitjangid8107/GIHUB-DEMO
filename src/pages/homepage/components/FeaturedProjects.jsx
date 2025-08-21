import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FeaturedProjects = () => {
  const featuredProjects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include real-time inventory, payment processing, and admin dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "Full Stack",
      link: "/projects/1",
      featured: true
    },
    {
      id: 2,
      title: "AI-Powered Analytics Dashboard",
      description: "Real-time analytics dashboard with machine learning insights, interactive charts, and predictive analytics for business intelligence.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      technologies: ["React", "Python", "TensorFlow", "D3.js"],
      category: "AI/ML",
      link: "/projects/2",
      featured: true
    },
    {
      id: 3,
      title: "Cloud-Native Microservices",
      description: "Scalable microservices architecture deployed on AWS with Docker, Kubernetes, and CI/CD pipeline for high availability.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
      technologies: ["AWS", "Docker", "Kubernetes", "Node.js"],
      category: "DevOps",
      link: "/projects/3",
      featured: true
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-fluid-3xl font-heading font-bold text-foreground mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-fluid-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Showcasing my latest work in full-stack development, AI/ML, and cloud solutions. 
            Each project demonstrates modern technologies and best practices.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="card-modern group overflow-hidden hover-lift"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* View Project Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    to={project.link}
                    className="bg-white/90 backdrop-blur-sm text-foreground px-6 py-3 rounded-full font-body font-semibold hover:bg-white transition-colors duration-300 flex items-center space-x-2"
                  >
                    <span>View Project</span>
                    <Icon name="ExternalLink" size={16} />
                  </Link>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-body font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <Link
                  to={project.link}
                  className="inline-flex items-center space-x-2 text-primary font-body font-semibold text-sm hover:text-secondary transition-colors duration-300"
                >
                  <span>Learn More</span>
                  <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center">
          <Link
            to="/projects"
            className="btn-primary group inline-flex items-center"
          >
            <span>View All Projects</span>
            <Icon name="ArrowRight" size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-48 h-48 bg-gradient-to-br from-accent/5 to-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default FeaturedProjects;