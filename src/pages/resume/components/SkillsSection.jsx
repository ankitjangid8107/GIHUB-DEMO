import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SkillsSection = ({ skillCategories }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  const getProficiencyColor = (level) => {
    switch (level) {
      case 'Expert': return 'bg-success';
      case 'Advanced': return 'bg-primary';
      case 'Intermediate': return 'bg-warning';
      case 'Beginner': return 'bg-muted-foreground';
      default: return 'bg-muted-foreground';
    }
  };

  const getProficiencyWidth = (level) => {
    switch (level) {
      case 'Expert': return 'w-full';
      case 'Advanced': return 'w-4/5';
      case 'Intermediate': return 'w-3/5';
      case 'Beginner': return 'w-2/5';
      default: return 'w-1/5';
    }
  };

  return (
    <div className="glass-card mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
          <Icon name="Code" size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Technical Skills
        </h2>
      </div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {skillCategories?.map((category, index) => (
          <button
            key={index}
            onClick={() => setActiveCategory(index)}
            className={`px-4 py-2 rounded-lg font-body font-medium transition-all duration-300 hover-lift ${
              activeCategory === index
                ? 'bg-primary text-primary-foreground shadow-soft'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {category?.name}
          </button>
        ))}
      </div>
      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories?.[activeCategory]?.skills?.map((skill, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                  <Icon name={skill?.icon} size={16} className="text-primary" />
                </div>
                <span className="font-body font-medium text-foreground">
                  {skill?.name}
                </span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-body font-medium ${
                skill?.proficiency === 'Expert' ? 'bg-success/10 text-success' :
                skill?.proficiency === 'Advanced' ? 'bg-primary/10 text-primary' :
                skill?.proficiency === 'Intermediate'? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
              }`}>
                {skill?.proficiency}
              </span>
            </div>
            
            {/* Proficiency Bar */}
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full ${getProficiencyColor(skill?.proficiency)} ${getProficiencyWidth(skill?.proficiency)} transition-all duration-500 ease-out`}
              ></div>
            </div>
            
            {/* Years of Experience */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{skill?.experience} years experience</span>
              {skill?.projects && (
                <span>{skill?.projects} projects</span>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Skill Summary */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {skillCategories?.reduce((total, category) => 
                total + category?.skills?.filter(skill => skill?.proficiency === 'Expert')?.length, 0
              )}
            </div>
            <div className="text-sm text-muted-foreground font-body">Expert Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {skillCategories?.reduce((total, category) => 
                total + category?.skills?.filter(skill => skill?.proficiency === 'Advanced')?.length, 0
              )}
            </div>
            <div className="text-sm text-muted-foreground font-body">Advanced</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {skillCategories?.reduce((total, category) => total + category?.skills?.length, 0)}
            </div>
            <div className="text-sm text-muted-foreground font-body">Total Skills</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {Math.round(skillCategories?.reduce((total, category) => 
                total + category?.skills?.reduce((sum, skill) => {
                  const exp = parseInt(skill?.experience);
                  return sum + (isNaN(exp) ? 0 : exp);
                }, 0), 0
              ) / skillCategories?.reduce((total, category) => total + category?.skills?.length, 0))}
            </div>
            <div className="text-sm text-muted-foreground font-body">Avg. Experience</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;