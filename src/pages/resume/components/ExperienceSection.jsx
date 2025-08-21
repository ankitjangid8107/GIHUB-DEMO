import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ExperienceSection = ({ experiences }) => {
  const [expandedItems, setExpandedItems] = useState(new Set([0])); // First item expanded by default

  const toggleExpanded = (index) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded?.has(index)) {
      newExpanded?.delete(index);
    } else {
      newExpanded?.add(index);
    }
    setExpandedItems(newExpanded);
  };

  const formatDate = (dateString) => {
    if (dateString === 'Present') return 'Present';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate === 'Present' ? new Date() : new Date(endDate);
    const months = (end?.getFullYear() - start?.getFullYear()) * 12 + (end?.getMonth() - start?.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (years === 0) return `${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
    if (remainingMonths === 0) return `${years} year${years !== 1 ? 's' : ''}`;
    return `${years} year${years !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
  };

  return (
    <div className="glass-card mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
          <Icon name="Briefcase" size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Professional Experience
        </h2>
      </div>
      <div className="space-y-6">
        {experiences?.map((experience, index) => (
          <div key={index} className="relative">
            {/* Timeline Line */}
            {index < experiences?.length - 1 && (
              <div className="absolute left-6 top-16 w-0.5 h-full bg-border"></div>
            )}
            
            {/* Timeline Dot */}
            <div className="absolute left-4 top-8 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-soft"></div>
            
            {/* Content */}
            <div className="ml-12">
              <div 
                className="cursor-pointer hover:bg-muted/50 rounded-lg p-4 -m-4 transition-colors"
                onClick={() => toggleExpanded(index)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
                      {experience?.position}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-primary font-body font-medium">
                        {experience?.company}
                      </span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground font-body">
                        {experience?.location}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>
                        {formatDate(experience?.startDate)} - {formatDate(experience?.endDate)}
                      </span>
                      <span>•</span>
                      <span>{calculateDuration(experience?.startDate, experience?.endDate)}</span>
                    </div>
                  </div>
                  <Icon 
                    name={expandedItems?.has(index) ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-muted-foreground transition-transform"
                  />
                </div>
              </div>

              {/* Expanded Content */}
              {expandedItems?.has(index) && (
                <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 duration-300">
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {experience?.description}
                  </p>
                  
                  {/* Key Achievements */}
                  <div>
                    <h4 className="font-body font-semibold text-foreground mb-3">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {experience?.achievements?.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start space-x-3">
                          <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground font-body text-sm leading-relaxed">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div>
                    <h4 className="font-body font-semibold text-foreground mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience?.technologies?.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-body font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;