import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const TimelineSection = () => {
  const [expandedItem, setExpandedItem] = useState(null);

  const timelineData = [
    {
      year: "2024",
      title: "Senior Full Stack Developer",
      company: "TechVision Solutions",
      type: "career",
      icon: "Briefcase",
      description: "Leading a team of 8 developers in building next-generation SaaS platforms. Architected microservices handling 1M+ daily transactions.",
      achievements: [
        "Reduced system latency by 40% through optimized database queries and caching strategies",
        "Implemented CI/CD pipelines that decreased deployment time from 2 hours to 15 minutes",
        "Mentored 5 junior developers, with 3 receiving promotions within 6 months",
        "Led the migration from monolith to microservices architecture"
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "PostgreSQL", "Redis"]
    },
    {
      year: "2023",
      title: "AWS Solutions Architect Certification",
      company: "Amazon Web Services",
      type: "achievement",
      icon: "Award",
      description: "Achieved AWS Solutions Architect Professional certification, validating expertise in designing distributed systems on AWS.",
      achievements: [
        "Scored 890/1000 on the professional-level examination",
        "Demonstrated proficiency in designing resilient, scalable architectures",
        "Validated expertise in cost optimization and security best practices",
        "Joined the top 15% of certified AWS professionals globally"
      ],
      technologies: ["AWS", "CloudFormation", "Lambda", "EC2", "RDS", "S3"]
    },
    {
      year: "2022",
      title: "Full Stack Developer",
      company: "InnovateTech Startup",
      type: "career",
      icon: "Code",
      description: "Joined as the 3rd engineer in a fast-growing fintech startup. Built the entire frontend architecture and contributed to backend services.",
      achievements: [
        "Developed responsive web application serving 50K+ active users",
        "Implemented real-time payment processing with 99.9% uptime",
        "Created automated testing suite achieving 95% code coverage",
        "Optimized application performance resulting in 60% faster load times"
      ],
      technologies: ["Vue.js", "Python", "Django", "PostgreSQL", "Stripe API", "WebSockets"]
    },
    {
      year: "2021",
      title: "Open Source Contributor",
      company: "Various Projects",
      type: "achievement",
      icon: "GitBranch",
      description: "Became an active contributor to open source projects, focusing on developer tools and UI libraries.",
      achievements: [
        "Contributed to 12 open source projects with 500+ stars combined",
        "Maintained a React component library with 10K+ weekly downloads",
        "Spoke at 3 developer conferences about open source best practices",
        "Received GitHub Arctic Code Vault Contributor badge"
      ],
      technologies: ["React", "TypeScript", "Storybook", "Jest", "GitHub Actions"]
    },
    {
      year: "2020",
      title: "Frontend Developer",
      company: "Digital Agency Pro",
      type: "career",
      icon: "Monitor",
      description: "Specialized in creating high-performance web applications for enterprise clients. Focused on user experience and accessibility.",
      achievements: [
        "Delivered 25+ client projects with 100% on-time completion rate",
        "Improved client website performance scores by average of 35%",
        "Implemented accessibility standards achieving WCAG 2.1 AA compliance",
        "Led frontend architecture decisions for team of 6 developers"
      ],
      technologies: ["React", "SCSS", "Webpack", "Figma", "Adobe Creative Suite"]
    },
    {
      year: "2019",
      title: "Computer Science Degree",
      company: "University of Technology",
      type: "education",
      icon: "GraduationCap",
      description: "Graduated with honors in Computer Science, specializing in software engineering and data structures.",
      achievements: [
        "Graduated Magna Cum Laude with 3.8/4.0 GPA",
        "Completed senior capstone project on machine learning applications",
        "President of Computer Science Student Association for 2 years",
        "Published research paper on algorithm optimization techniques"
      ],
      technologies: ["Java", "Python", "C++", "MySQL", "Machine Learning", "Data Structures"]
    }
  ];

  const toggleExpanded = (index) => {
    setExpandedItem(expandedItem === index ? null : index);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'career': return 'from-primary to-secondary';
      case 'achievement': return 'from-accent to-primary';
      case 'education': return 'from-warning to-accent';
      default: return 'from-primary to-secondary';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'career': return 'bg-primary';
      case 'achievement': return 'bg-accent';
      case 'education': return 'bg-warning';
      default: return 'bg-primary';
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
            My Professional{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From university halls to enterprise boardrooms, here's the story of my growth as a developer,
            the challenges I've overcome, and the milestones that shaped my career.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

          {/* Timeline Items */}
          <div className="space-y-8">
            {timelineData?.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-start"
              >
                {/* Timeline Dot */}
                <div className={`relative z-10 w-16 h-16 ${getTypeIcon(item?.type)} rounded-full flex items-center justify-center shadow-lg mr-8 flex-shrink-0`}>
                  <Icon name={item?.icon} size={24} className="text-white" />
                </div>

                {/* Content Card */}
                <div className="flex-1 min-w-0">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="glass rounded-2xl p-6 cursor-pointer hover-lift"
                    onClick={() => toggleExpanded(index)}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(item?.type)}`}>
                            {item?.year}
                          </span>
                          <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                            {item?.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                          {item?.title}
                        </h3>
                        <p className="text-primary font-medium">{item?.company}</p>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedItem === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
                      </motion.div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {item?.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item?.technologies?.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {expandedItem === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-border pt-4 mt-4"
                        >
                          <h4 className="font-semibold text-foreground mb-3 flex items-center">
                            <Icon name="Star" size={16} className="text-warning mr-2" />
                            Key Achievements
                          </h4>
                          <ul className="space-y-2">
                            {item?.achievements?.map((achievement, achIndex) => (
                              <motion.li
                                key={achIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: achIndex * 0.1 }}
                                className="flex items-start text-sm text-muted-foreground"
                              >
                                <Icon name="CheckCircle" size={16} className="text-success mr-2 mt-0.5 flex-shrink-0" />
                                {achievement}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            ))}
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
            { number: "5+", label: "Years Experience", icon: "Calendar" },
            { number: "50+", label: "Projects Completed", icon: "FolderCheck" },
            { number: "15+", label: "Technologies Mastered", icon: "Code2" },
            { number: "99%", label: "Client Satisfaction", icon: "Heart" }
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

export default TimelineSection;