import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactCTA = () => {
  const contactMethods = [
    {
      title: "Let\'s Discuss Your Project",
      description: "Ready to bring your ideas to life? Let's schedule a consultation to discuss your project requirements and how I can help.",
      icon: "MessageCircle",
      action: "Start Conversation",
      link: "/contact",
      color: "from-primary to-secondary"
    },
    {
      title: "Hire Me for Your Team",
      description: "Looking for a dedicated full-stack developer? Explore my experience, skills, and availability for your next opportunity.",
      icon: "Briefcase",
      action: "View Resume",
      link: "/resume",
      color: "from-secondary to-accent"
    },
    {
      title: "Collaborate & Connect",
      description: "Interested in collaboration, mentorship, or just want to connect? I'm always open to meaningful professional relationships.",
      icon: "Users",
      action: "Connect Now",
      link: "/contact",
      color: "from-accent to-primary"
    }
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/in/ankitjangid", color: "hover:text-blue-600" },
    { name: "GitHub", icon: "Github", url: "https://github.com/ankitjangid", color: "hover:text-gray-800" },
    { name: "Twitter", icon: "Twitter", url: "https://twitter.com/ankitjangid", color: "hover:text-blue-400" },
    { name: "Email", icon: "Mail", url: "mailto:ankit@example.com", color: "hover:text-red-500" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-primary/5 to-secondary/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gradient mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body">
            Whether you're looking to build something amazing, need technical expertise, 
            or want to explore collaboration opportunities, I'm here to help bring your vision to life.
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {contactMethods?.map((method, index) => (
            <motion.div
              key={method?.title}
              variants={itemVariants}
              className="group glass-card hover-lift text-center relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${method?.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10 p-6">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${method?.color} flex items-center justify-center shadow-soft`}>
                  <Icon name={method?.icon} size={28} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {method?.title}
                </h3>
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  {method?.description}
                </p>

                {/* Action Button */}
                <Link to={method?.link}>
                  <Button
                    variant="outline"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                  >
                    {method?.action}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Contact & Social Links */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Quick Connect
            </h3>
            <p className="text-muted-foreground font-body mb-6">
              Prefer to reach out directly? Connect with me on your preferred platform.
            </p>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-6">
              {socialLinks?.map((social) => (
                <motion.a
                  key={social?.name}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground flex items-center justify-center transition-all duration-300 hover-lift ${social?.color}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon name={social?.icon} size={20} />
                </motion.a>
              ))}
            </div>

            {/* Direct Contact Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Mail" size={16} />
                <span>ankit@example.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Phone" size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} />
                <span>Available Worldwide</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Response Time Promise */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground bg-muted/50 px-4 py-2 rounded-full">
            <Icon name="Clock" size={16} className="text-primary" />
            <span>Typically responds within 24 hours</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;