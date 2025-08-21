import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SkillsVisualization = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      title: "Frontend Development",
      icon: "Monitor",
      color: "from-primary to-secondary",
      skills: [
        { name: "React/Next.js", level: 95, experience: "4+ years" },
        { name: "TypeScript", level: 90, experience: "3+ years" },
        { name: "Tailwind CSS", level: 92, experience: "3+ years" },
        { name: "JavaScript ES6+", level: 94, experience: "5+ years" },
        { name: "HTML5/CSS3", level: 96, experience: "6+ years" },
        { name: "Vue.js", level: 78, experience: "2+ years" }
      ]
    },
    backend: {
      title: "Backend Development",
      icon: "Server",
      color: "from-secondary to-accent",
      skills: [
        { name: "Node.js/Express", level: 88, experience: "4+ years" },
        { name: "Python/Django", level: 85, experience: "3+ years" },
        { name: "PostgreSQL", level: 87, experience: "4+ years" },
        { name: "MongoDB", level: 82, experience: "3+ years" },
        { name: "Redis", level: 79, experience: "2+ years" },
        { name: "GraphQL", level: 76, experience: "2+ years" }
      ]
    },
    devops: {
      title: "DevOps & Cloud",
      icon: "Cloud",
      color: "from-accent to-primary",
      skills: [
        { name: "AWS Services", level: 83, experience: "3+ years" },
        { name: "Docker", level: 86, experience: "3+ years" },
        { name: "Kubernetes", level: 74, experience: "2+ years" },
        { name: "CI/CD Pipelines", level: 81, experience: "3+ years" },
        { name: "Terraform", level: 72, experience: "1+ years" },
        { name: "Monitoring Tools", level: 77, experience: "2+ years" }
      ]
    },
    tools: {
      title: "Tools & Workflow",
      icon: "Settings",
      color: "from-primary to-accent",
      skills: [
        { name: "Git/GitHub", level: 93, experience: "5+ years" },
        { name: "VS Code", level: 95, experience: "5+ years" },
        { name: "Figma", level: 84, experience: "3+ years" },
        { name: "Postman", level: 89, experience: "4+ years" },
        { name: "Jira/Agile", level: 87, experience: "4+ years" },
        { name: "Testing (Jest)", level: 82, experience: "3+ years" }
      ]
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const getSkillColor = (level) => {
    if (level >= 90) return 'bg-success';
    if (level >= 80) return 'bg-primary';
    if (level >= 70) return 'bg-warning';
    return 'bg-muted-foreground';
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gradient mb-6">
            Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body">
            A comprehensive overview of my technical skills, experience levels, 
            and proficiency across different domains of software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Category Selector */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Skill Categories
              </h3>
              <div className="space-y-3">
                {Object.entries(skillCategories)?.map(([key, category]) => (
                  <motion.button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`w-full p-4 rounded-lg text-left transition-all duration-300 hover-lift focus-ring ${
                      activeCategory === key
                        ? 'bg-primary text-primary-foreground shadow-soft'
                        : 'bg-muted hover:bg-muted/80 text-foreground'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon 
                        name={category?.icon} 
                        size={20} 
                        className={activeCategory === key ? 'text-primary-foreground' : 'text-primary'}
                      />
                      <div>
                        <div className="font-medium font-body">
                          {category?.title}
                        </div>
                        <div className={`text-sm ${
                          activeCategory === key ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        }`}>
                          {skillCategories?.[key]?.skills?.length} skills
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Display */}
          <div className="lg:col-span-2">
            <motion.div
              key={activeCategory}
              className="glass-card p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skillCategories?.[activeCategory]?.color} flex items-center justify-center`}>
                  <Icon 
                    name={skillCategories?.[activeCategory]?.icon} 
                    size={24} 
                    className="text-white"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">
                    {skillCategories?.[activeCategory]?.title}
                  </h3>
                  <p className="text-muted-foreground font-body">
                    Proficiency levels and experience
                  </p>
                </div>
              </div>

              <motion.div
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {skillCategories?.[activeCategory]?.skills?.map((skill, index) => (
                  <motion.div
                    key={skill?.name}
                    variants={itemVariants}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium text-foreground font-body">
                          {skill?.name}
                        </span>
                        <span className="text-sm text-muted-foreground ml-2">
                          ({skill?.experience})
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {skill?.level}%
                      </span>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${getSkillColor(skill?.level)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill?.level}%` }}
                          transition={{ 
                            duration: 1, 
                            delay: index * 0.1,
                            ease: "easeOut"
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Skill Level Legend */}
              <div className="mt-8 pt-6 border-t border-border">
                <h4 className="text-sm font-medium text-foreground mb-3 font-body">
                  Proficiency Levels
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-muted-foreground">Expert (90%+)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Advanced (80%+)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-muted-foreground">Intermediate (70%+)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                    <span className="text-muted-foreground">Beginner (&lt;70%)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsVisualization;