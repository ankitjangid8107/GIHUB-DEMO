import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Product Manager",
      company: "TechVision Solutions",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      content: `Working with Ankit has been an absolute game-changer for our product development. His ability to translate complex business requirements into elegant technical solutions is unmatched.\n\nWhat sets him apart is his proactive communication and genuine care for the end-user experience. He doesn't just write code—he crafts solutions that solve real problems.`,
      project: "SaaS Platform Redesign",
      metrics: "40% increase in user engagement"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "CTO",
      company: "InnovateTech Startup",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      content: `Ankit joined us as our third engineer and quickly became the backbone of our technical team. His full-stack expertise and leadership skills helped us scale from 1K to 50K users.\n\nHis code quality is exceptional, and his mentoring of junior developers has been invaluable. I can't recommend him highly enough for any technical leadership role.`,
      project: "Fintech Platform Development",
      metrics: "5000% user growth in 18 months"
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Design Director",
      company: "Digital Agency Pro",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      content: `As a designer, I've worked with many developers, but Ankit stands out for his deep understanding of user experience principles. He brings designs to life with pixel-perfect precision.\n\nHis collaborative approach and willingness to iterate based on user feedback makes him an ideal partner for any design-focused project.`,
      project: "E-commerce Platform UI/UX",
      metrics: "35% improvement in conversion rates"
    },
    {
      id: 4,
      name: "David Park",
      role: "Senior Developer",
      company: "CloudTech Solutions",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      rating: 5,
      content: `Ankit's technical depth and problem-solving abilities are truly impressive. During our collaboration on a complex microservices architecture, he consistently delivered clean, scalable solutions.\n\nHis knowledge of modern development practices and cloud technologies helped us achieve 99.9% uptime and significantly reduced our infrastructure costs.`,
      project: "Microservices Migration",
      metrics: "60% reduction in system latency"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      role: "Startup Founder",
      company: "GreenTech Innovations",
      avatar: "https://randomuser.me/api/portraits/women/42.jpg",
      rating: 5,
      content: `Ankit helped us build our MVP from the ground up, and his strategic thinking was crucial to our success. He understood our vision and translated it into a robust, scalable platform.\n\nHis ability to work under tight deadlines while maintaining code quality is remarkable. We secured our Series A funding largely thanks to the solid foundation he built.`,
      project: "Environmental Monitoring Platform",
      metrics: "Successfully raised $2M Series A"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  const currentData = testimonials?.[currentTestimonial];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
            What People{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Say About Me
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Authentic feedback from colleagues, clients, and collaborators who have experienced 
            my work firsthand. These testimonials reflect the impact of our partnerships.
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-8 lg:p-12 mb-8"
            >
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                {/* Avatar & Info */}
                <div className="text-center lg:text-left">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="relative inline-block mb-6"
                  >
                    <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden mx-auto lg:mx-0 shadow-xl">
                      <Image
                        src={currentData?.avatar}
                        alt={currentData?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <Icon name="Quote" size={16} className="text-white" />
                    </div>
                  </motion.div>

                  <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                    {currentData?.name}
                  </h3>
                  <p className="text-primary font-medium mb-1">{currentData?.role}</p>
                  <p className="text-sm text-muted-foreground mb-4">{currentData?.company}</p>

                  {/* Rating */}
                  <div className="flex justify-center lg:justify-start space-x-1 mb-4">
                    {[...Array(currentData?.rating)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
                    ))}
                  </div>

                  {/* Project Info */}
                  <div className="glass rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Project</p>
                    <p className="text-sm font-medium text-foreground mb-2">{currentData?.project}</p>
                    <p className="text-xs text-success font-semibold">{currentData?.metrics}</p>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="lg:col-span-2">
                  <div className="relative">
                    <Icon name="Quote" size={48} className="text-primary/20 absolute -top-4 -left-4" />
                    <div className="relative z-10">
                      {currentData?.content?.split('\n\n')?.map((paragraph, index) => (
                        <p key={index} className="text-lg text-foreground leading-relaxed mb-4 last:mb-0">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            {/* Previous/Next Buttons */}
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 glass rounded-full flex items-center justify-center hover-lift"
              >
                <Icon name="ChevronLeft" size={20} className="text-foreground" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 glass rounded-full flex items-center justify-center hover-lift"
              >
                <Icon name="ChevronRight" size={20} className="text-foreground" />
              </motion.button>
            </div>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-primary scale-125' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            {/* Auto-play Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`w-12 h-12 glass rounded-full flex items-center justify-center hover-lift ${
                isAutoPlaying ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon name={isAutoPlaying ? "Pause" : "Play"} size={20} />
            </motion.button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: "50+", label: "Happy Clients", icon: "Users" },
            { number: "5.0", label: "Average Rating", icon: "Star" },
            { number: "100%", label: "Project Success", icon: "CheckCircle" },
            { number: "24/7", label: "Support Available", icon: "Clock" }
          ]?.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="glass rounded-xl p-6 text-center hover-lift"
            >
              <Icon name={stat?.icon} size={32} className="text-primary mx-auto mb-3" />
              <div className="text-2xl font-heading font-bold text-foreground mb-1">
                {stat?.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat?.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;