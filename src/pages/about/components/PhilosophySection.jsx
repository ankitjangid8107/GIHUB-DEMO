import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const PhilosophySection = () => {
  const philosophyPoints = [
    {
      icon: "Code",
      title: "Clean Code Philosophy",
      description: `I believe that code is poetry in motion. Every line should tell a story, every function should have a purpose, and every architecture should stand the test of time.\n\nWriting maintainable, scalable code isn't just about following best practices—it's about respecting the craft and the developers who will work with it tomorrow.`
    },
    {
      icon: "Users",
      title: "User-Centric Design",
      description: `Technology exists to serve people, not the other way around. Every pixel, every interaction, and every feature should enhance the human experience.\n\nI approach development with empathy, always asking: 'How will this make someone's day better?' The answer guides every decision I make.`
    },
    {
      icon: "Zap",
      title: "Innovation Through Iteration",
      description: `Great solutions aren't born perfect—they evolve through continuous refinement. I embrace the iterative process, learning from each cycle and pushing boundaries.\n\nInnovation happens when curiosity meets persistence. I'm always exploring new technologies, not for the sake of novelty, but to solve problems more elegantly.`
    },
    {
      icon: "Heart",
      title: "Passion-Driven Excellence",
      description: `When you love what you do, excellence becomes inevitable. My passion for development isn't just about writing code—it's about creating digital experiences that matter.\n\nEvery project is an opportunity to learn something new, solve a unique challenge, and contribute to something bigger than myself.`
    }
  ];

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
            My Development{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Philosophy
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            These core principles guide every line of code I write and every solution I architect.
            They're not just beliefs—they're the foundation of how I approach technology and life.
          </p>
        </motion.div>

        {/* Philosophy Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {philosophyPoints?.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl p-8 h-full hover-lift transition-all duration-300 hover:shadow-2xl">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg"
                >
                  <Icon name={point?.icon} size={28} className="text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {point?.title}
                </h3>
                
                <div className="text-muted-foreground leading-relaxed space-y-4">
                  {point?.description?.split('\n\n')?.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-sm lg:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Decorative Element */}
                <div className="mt-6 h-1 w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto">
            <Icon name="Quote" size={48} className="text-primary/30 mx-auto mb-6" />
            <blockquote className="text-xl lg:text-2xl font-medium text-foreground mb-6 italic leading-relaxed">
              "The best code is not just functional—it's a bridge between human creativity and digital possibility. 
              Every project is an opportunity to build something that makes the world a little bit better."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary"></div>
              <span className="text-primary font-semibold">Ankit Jangid</span>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;