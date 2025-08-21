import React from 'react';
import Icon from '../../../components/AppIcon';

const EducationSection = ({ education }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getGradeColor = (grade) => {
    const numericGrade = parseFloat(grade);
    if (numericGrade >= 9.0 || grade?.includes('A')) return 'text-success';
    if (numericGrade >= 8.0 || grade?.includes('B')) return 'text-primary';
    if (numericGrade >= 7.0) return 'text-warning';
    return 'text-muted-foreground';
  };

  return (
    <div className="glass-card mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center">
          <Icon name="GraduationCap" size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Education
        </h2>
      </div>
      <div className="space-y-6">
        {education?.map((edu, index) => (
          <div key={index} className="relative">
            {/* Timeline Line */}
            {index < education?.length - 1 && (
              <div className="absolute left-6 top-16 w-0.5 h-full bg-border"></div>
            )}
            
            {/* Timeline Dot */}
            <div className="absolute left-4 top-8 w-4 h-4 bg-secondary rounded-full border-4 border-background shadow-soft"></div>
            
            {/* Content */}
            <div className="ml-12">
              <div className="bg-muted/30 rounded-lg p-6 hover-lift transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {edu?.degree}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="School" size={16} className="text-secondary" />
                      <span className="text-secondary font-body font-medium">
                        {edu?.institution}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={14} />
                        <span>{edu?.location}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Calendar" size={14} />
                        <span>
                          {formatDate(edu?.startDate)} - {formatDate(edu?.endDate)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Grade/GPA */}
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className={`text-lg font-heading font-bold ${getGradeColor(edu?.grade)}`}>
                        {edu?.grade}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {edu?.gradeType}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {edu?.description && (
                  <p className="text-muted-foreground font-body leading-relaxed mb-4">
                    {edu?.description}
                  </p>
                )}

                {/* Relevant Coursework */}
                {edu?.coursework && edu?.coursework?.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-body font-semibold text-foreground mb-2">
                      Relevant Coursework:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu?.coursework?.map((course, courseIndex) => (
                        <span 
                          key={courseIndex}
                          className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-body font-medium"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Achievements */}
                {edu?.achievements && edu?.achievements?.length > 0 && (
                  <div>
                    <h4 className="font-body font-semibold text-foreground mb-2">
                      Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {edu?.achievements?.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start space-x-2">
                          <Icon name="Award" size={14} className="text-warning mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground font-body text-sm">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationSection;