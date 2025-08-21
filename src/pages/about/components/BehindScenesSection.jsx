import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BehindScenesSection = () => {
  const [activeTab, setActiveTab] = useState('workspace');

  const tabs = {
    workspace: {
      title: "My Workspace",
      icon: "Monitor",
      content: {
        title: "Where the Magic Happens",
        description: "A carefully curated environment designed for maximum productivity and creativity. Every element serves a purpose in my development workflow.",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop",
        details: [
          {
            icon: "Laptop",
            title: "MacBook Pro M2",
            description: "16-inch powerhouse with 32GB RAM for seamless multitasking and development"
          },
          {
            icon: "Monitor",
            title: "Dual 4K Setup",
            description: "Two 27-inch monitors for expanded workspace and efficient code review"
          },
          {
            icon: "Headphones",
            title: "Sony WH-1000XM4",
            description: "Noise-canceling headphones for deep focus during complex problem-solving"
          },
          {
            icon: "Coffee",
            title: "Coffee Station",
            description: "Premium espresso machine because great code requires great coffee"
          }
        ]
      }
    },
    workflow: {
      title: "Daily Workflow",
      icon: "Clock",
      content: {
        title: "A Day in My Developer Life",
        description: "Structured routines and proven methodologies that keep me productive, creative, and continuously learning in the fast-paced world of technology.",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
        details: [
          {
            icon: "Sun",
            title: "Morning Ritual (6:00 AM)",
            description: "Start with meditation, review industry news, and plan the day's priorities"
          },
          {
            icon: "Code",
            title: "Deep Work (9:00 AM - 12:00 PM)",
            description: "Tackle complex problems when mental energy is highest, no meetings allowed"
          },
          {
            icon: "Users",
            title: "Collaboration (2:00 PM - 4:00 PM)",
            description: "Team meetings, code reviews, and mentoring sessions with junior developers"
          },
          {
            icon: "BookOpen",
            title: "Learning Time (7:00 PM - 9:00 PM)",
            description: "Explore new technologies, work on side projects, or contribute to open source"
          }
        ]
      }
    },
    values: {
      title: "Core Values",
      icon: "Heart",
      content: {
        title: "What Drives Me Forward",
        description: "The fundamental principles that guide my decisions, shape my work ethic, and define how I approach both technical challenges and human relationships.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
        details: [
          {
            icon: "Target",
            title: "Excellence Over Perfection",
            description: "Striving for high-quality solutions while embracing iterative improvement"
          },
          {
            icon: "Users",
            title: "Collaboration First",
            description: "Believing that the best solutions emerge from diverse perspectives and teamwork"
          },
          {
            icon: "Lightbulb",
            title: "Continuous Learning",
            description: "Staying curious and adapting to new technologies and methodologies"
          },
          {
            icon: "Shield",
            title: "Ethical Technology",
            description: "Building solutions that respect privacy, accessibility, and human dignity"
          }
        ]
      }
    },
    interests: {
      title: "Beyond Code",
      icon: "Smile",
      content: {
        title: "Life Outside Development",
        description: "The hobbies, interests, and activities that keep me balanced, inspired, and bring fresh perspectives to my professional work.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        details: [
          {
            icon: "Camera",
            title: "Photography",
            description: "Capturing moments and exploring composition principles that influence my UI design"
          },
          {
            icon: "Mountain",
            title: "Hiking & Nature",
            description: "Finding clarity and inspiration in nature, often leading to breakthrough solutions"
          },
          {
            icon: "Music",
            title: "Music Production",
            description: "Creating electronic music as a creative outlet and pattern recognition exercise"
          },
          {
            icon: "Plane",
            title: "Travel & Culture",
            description: "Exploring different cultures to understand diverse user perspectives and needs"
          }
        ]
      }
    }
  };

  const workingPrinciples = [
    {
      icon: "Zap",
      title: "Rapid Prototyping",
      description: "I believe in building quickly to test ideas, then iterating based on real feedback rather than assumptions."
    },
    {
      icon: "Users",
      title: "User-Centric Approach",
      description: "Every technical decision is evaluated through the lens of user experience and business value."
    },
    {
      icon: "RefreshCw",
      title: "Agile Mindset",
      description: "Embracing change, delivering value incrementally, and maintaining open communication with stakeholders."
    },
    {
      icon: "Shield",
      title: "Quality Assurance",
      description: "Comprehensive testing, code reviews, and documentation are non-negotiable parts of my process."
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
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
            Behind the{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Scenes
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get to know the person behind the code. My workspace, daily routines, core values, 
            and the interests that shape my perspective as a developer and human being.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(tabs)?.map(([key, tab]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === key
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'glass text-foreground hover:bg-primary/10 hover-lift'
              }`}
            >
              <Icon name={tab?.icon} size={20} />
              <span className="hidden sm:inline">{tab?.title}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mb-16"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image Side */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden glass shadow-2xl">
                  <Image
                    src={tabs?.[activeTab]?.content?.image}
                    alt={tabs?.[activeTab]?.content?.title}
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
                </div>
                
                {/* Floating Badge */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 glass rounded-xl p-3 shadow-lg"
                >
                  <Icon name={tabs?.[activeTab]?.icon} size={24} className="text-primary" />
                </motion.div>
              </motion.div>

              {/* Content Side */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-4">
                  {tabs?.[activeTab]?.content?.title}
                </h3>
                
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {tabs?.[activeTab]?.content?.description}
                </p>

                <div className="space-y-6">
                  {tabs?.[activeTab]?.content?.details?.map((detail, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                      className="flex items-start space-x-4 p-4 glass rounded-xl hover-lift"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon name={detail?.icon} size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {detail?.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {detail?.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Working Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              My Working{' '}
              <span className="text-gradient bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Principles
              </span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The core methodologies and approaches that guide how I tackle projects and collaborate with teams.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workingPrinciples?.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-xl p-6 text-center hover-lift group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={principle?.icon} size={28} className="text-white" />
                </div>
                
                <h4 className="font-semibold text-foreground mb-3">
                  {principle?.title}
                </h4>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle?.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="glass rounded-3xl p-8 lg:p-12 text-center">
            <Icon name="Sparkles" size={48} className="text-primary mx-auto mb-6" />
            <h3 className="text-xl font-heading font-bold text-foreground mb-4">
              Fun Fact About Me
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              I've written over <span className="text-primary font-semibold">500,000 lines of code</span> in my career, 
              consumed approximately <span className="text-secondary font-semibold">3,650 cups of coffee</span>, 
              and solved countless bugs at <span className="text-accent font-semibold">3 AM</span>. 
              But the most rewarding part? Seeing users smile when they interact with something I've built. That's what keeps me coding! ☕️✨
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BehindScenesSection;