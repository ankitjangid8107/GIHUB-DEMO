import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "CTO at TechFlow Solutions",
      company: "TechFlow Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `Ankit delivered exceptional results on our e-commerce platform. His attention to detail, technical expertise, and ability to translate complex requirements into elegant solutions made him an invaluable team member. The platform now handles 10K+ daily users with 98% uptime.`,
      rating: 5,
      project: "E-Commerce Platform",
      metrics: "300% performance improvement"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Product Manager at DataViz Inc",
      company: "DataViz Inc",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `Working with Ankit on our analytics dashboard was a game-changer. He not only built a robust solution but also provided valuable insights on user experience and data visualization best practices. The dashboard now processes 1M+ data points with 94% prediction accuracy.`,
      rating: 5,
      project: "Analytics Dashboard",
      metrics: "50% faster data processing"
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Founder at FinTech Innovations",
      company: "FinTech Innovations",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `Ankit's work on our mobile banking app exceeded all expectations. His focus on security, user experience, and performance optimization resulted in a 4.8/5 app store rating and 50K+ successful transactions. His professionalism and expertise are unmatched.`,
      rating: 5,
      project: "Mobile Banking App",
      metrics: "4.8/5 app store rating"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Engineering Lead at CloudScale",
      company: "CloudScale",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `Ankit's expertise in cloud architecture and DevOps practices helped us scale our infrastructure efficiently. His implementation of CI/CD pipelines and monitoring solutions reduced deployment time by 70% and improved system reliability significantly.`,
      rating: 5,
      project: "Cloud Infrastructure",
      metrics: "70% faster deployments"
    }
  ];

  const githubStats = [
    { label: "Contributions", value: "1,247", icon: "GitCommit" },
    { label: "Repositories", value: "89", icon: "Folder" },
    { label: "Stars Earned", value: "342", icon: "Star" },
    { label: "Followers", value: "156", icon: "Users" }
  ];

  const recognitions = [
    {
      title: "Top Developer Award",
      organization: "DevCommunity 2024",
      icon: "Award",
      color: "text-warning"
    },
    {
      title: "Open Source Contributor",
      organization: "GitHub 2024",
      icon: "GitBranch",
      color: "text-primary"
    },
    {
      title: "Tech Speaker",
      organization: "ReactConf 2024",
      icon: "Mic",
      color: "text-secondary"
    },
    {
      title: "Mentor of the Year",
      organization: "CodeMentor 2024",
      icon: "Users",
      color: "text-accent"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gradient mb-6">
            Client Testimonials & Recognition
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body">
            Trusted by industry leaders and recognized by the developer community 
            for delivering exceptional results and innovative solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Testimonials Carousel */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-card p-8 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  {/* Quote Icon */}
                  <div className="text-primary/20">
                    <Icon name="Quote" size={48} />
                  </div>

                  {/* Testimonial Content */}
                  <blockquote className="text-foreground font-body leading-relaxed text-lg">
                    "{testimonials?.[currentTestimonial]?.content}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonials?.[currentTestimonial]?.rating)}
                  </div>

                  {/* Project & Metrics */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Icon name="Briefcase" size={16} />
                      <span>{testimonials?.[currentTestimonial]?.project}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="TrendingUp" size={16} />
                      <span>{testimonials?.[currentTestimonial]?.metrics}</span>
                    </div>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4 pt-6 border-t border-border">
                    <Image
                      src={testimonials?.[currentTestimonial]?.avatar}
                      alt={testimonials?.[currentTestimonial]?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground font-body">
                        {testimonials?.[currentTestimonial]?.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonials?.[currentTestimonial]?.role}
                      </div>
                      <div className="text-sm text-primary">
                        {testimonials?.[currentTestimonial]?.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between mt-8">
                <div className="flex space-x-2">
                  {testimonials?.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentTestimonial ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ChevronLeft"
                    onClick={prevTestimonial}
                    className="w-8 h-8 p-0"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ChevronRight"
                    onClick={nextTestimonial}
                    className="w-8 h-8 p-0"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* GitHub Stats & Recognition */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* GitHub Stats */}
            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Github" size={24} className="text-foreground" />
                <h3 className="text-xl font-heading font-bold text-foreground">
                  GitHub Activity
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {githubStats?.map((stat, index) => (
                  <motion.div
                    key={stat?.label}
                    className="text-center p-4 bg-muted/50 rounded-lg hover-lift"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Icon name={stat?.icon} size={20} className="text-primary mx-auto mb-2" />
                    <div className="text-2xl font-heading font-bold text-foreground">
                      {stat?.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-body">
                      {stat?.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Industry Recognition */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Industry Recognition
              </h3>
              <div className="space-y-4">
                {recognitions?.map((recognition, index) => (
                  <motion.div
                    key={recognition?.title}
                    className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg hover-lift"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Icon 
                      name={recognition?.icon} 
                      size={20} 
                      className={recognition?.color}
                    />
                    <div>
                      <div className="font-medium text-foreground font-body">
                        {recognition?.title}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {recognition?.organization}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;