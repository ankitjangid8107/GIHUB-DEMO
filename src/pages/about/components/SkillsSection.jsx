import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('technical');
  const [animatedValues, setAnimatedValues] = useState({});

  const skillCategories = {
    technical: {
      title: "Technical Skills",
      icon: "Code",
      description: "Programming languages, frameworks, and tools I use to build amazing applications",
      skills: [
        { name: "JavaScript/TypeScript", level: 95, icon: "FileCode", experience: "5+ years" },
        { name: "React/Next.js", level: 92, icon: "Component", experience: "4+ years" },
        { name: "Node.js/Express", level: 88, icon: "Server", experience: "4+ years" },
        { name: "Python/Django", level: 85, icon: "Code2", experience: "3+ years" },
        { name: "AWS/Cloud Services", level: 82, icon: "Cloud", experience: "3+ years" },
        { name: "PostgreSQL/MongoDB", level: 87, icon: "Database", experience: "4+ years" },
        { name: "Docker/Kubernetes", level: 78, icon: "Container", experience: "2+ years" },
        { name: "GraphQL/REST APIs", level: 90, icon: "Zap", experience: "4+ years" }
      ]
    },
    design: {
      title: "Design & UX",
      icon: "Palette",
      description: "Creating beautiful, intuitive user experiences that delight and engage",
      skills: [
        { name: "UI/UX Design", level: 88, icon: "Paintbrush", experience: "4+ years" },
        { name: "Figma/Adobe XD", level: 85, icon: "Figma", experience: "3+ years" },
        { name: "Responsive Design", level: 93, icon: "Smartphone", experience: "5+ years" },
        { name: "Design Systems", level: 87, icon: "Layout", experience: "3+ years" },
        { name: "Accessibility (WCAG)", level: 82, icon: "Eye", experience: "3+ years" },
        { name: "Animation/Motion", level: 79, icon: "Play", experience: "2+ years" },
        { name: "User Research", level: 75, icon: "Users", experience: "2+ years" },
        { name: "Prototyping", level: 83, icon: "Layers", experience: "3+ years" }
      ]
    },
    soft: {
      title: "Soft Skills",
      icon: "Users",
      description: "The human skills that make technical expertise truly effective",
      skills: [
        { name: "Team Leadership", level: 89, icon: "Crown", experience: "3+ years" },
        { name: "Project Management", level: 85, icon: "CheckSquare", experience: "4+ years" },
        { name: "Client Communication", level: 92, icon: "MessageCircle", experience: "5+ years" },
        { name: "Problem Solving", level: 94, icon: "Lightbulb", experience: "5+ years" },
        { name: "Mentoring", level: 87, icon: "GraduationCap", experience: "3+ years" },
        { name: "Agile/Scrum", level: 88, icon: "RefreshCw", experience: "4+ years" },
        { name: "Public Speaking", level: 78, icon: "Mic", experience: "2+ years" },
        { name: "Strategic Thinking", level: 83, icon: "Target", experience: "3+ years" }
      ]
    }
  };

  const certifications = [
    {
      name: "AWS Solutions Architect Professional",
      issuer: "Amazon Web Services",
      date: "2023",
      icon: "Award",
      verified: true,
      credentialId: "AWS-SAP-2023-AJ789"
    },
    {
      name: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2023",
      icon: "Cloud",
      verified: true,
      credentialId: "GCP-PD-2023-AJ456"
    },
    {
      name: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2022",
      icon: "Container",
      verified: true,
      credentialId: "CKA-2022-AJ123"
    },
    {
      name: "Meta Frontend Developer Professional",
      issuer: "Meta (Facebook)",
      date: "2022",
      icon: "Monitor",
      verified: true,
      credentialId: "META-FE-2022-AJ321"
    }
  ];

  // Animate skill bars when category changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const newValues = {};
      skillCategories?.[activeCategory]?.skills?.forEach((skill, index) => {
        setTimeout(() => {
          setAnimatedValues(prev => ({
            ...prev,
            [`${activeCategory}-${index}`]: skill?.level
          }));
        }, index * 100);
      });
    }, 200);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
            Skills &{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical abilities, design sensibilities, and the soft skills
            that enable me to deliver exceptional results in collaborative environments.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(skillCategories)?.map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === key
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'glass text-foreground hover:bg-primary/10 hover-lift'
              }`}
            >
              <Icon name={category?.icon} size={20} />
              <span>{category?.title}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mb-16"
          >
            {/* Category Description */}
            <div className="text-center mb-12">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                {skillCategories?.[activeCategory]?.title}
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {skillCategories?.[activeCategory]?.description}
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {skillCategories?.[activeCategory]?.skills?.map((skill, index) => (
                <motion.div
                  key={`${activeCategory}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass rounded-xl p-6 hover-lift"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                        <Icon name={skill?.icon} size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{skill?.name}</h4>
                        <p className="text-xs text-muted-foreground">{skill?.experience}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-primary">{skill?.level}%</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${animatedValues?.[`${activeCategory}-${index}`] || 0}%` 
                      }}
                      transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Professional{' '}
              <span className="text-gradient bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Certifications
              </span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Industry-recognized certifications that validate my expertise and commitment to continuous learning.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-xl p-6 text-center hover-lift group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={cert?.icon} size={28} className="text-white" />
                </div>
                
                <h4 className="font-semibold text-foreground mb-2 text-sm leading-tight">
                  {cert?.name}
                </h4>
                
                <p className="text-xs text-muted-foreground mb-2">{cert?.issuer}</p>
                
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <span className="text-xs text-primary font-medium">{cert?.date}</span>
                  {cert?.verified && (
                    <Icon name="CheckCircle" size={14} className="text-success" />
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground font-mono">
                  ID: {cert?.credentialId}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;