import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedProject = ({ project, onViewDetails }) => {
  if (!project) return null;

  return (
    <motion.div
      className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 mb-12 border border-primary/10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Star" size={20} className="text-accent" />
        <span className="text-accent font-semibold">Featured Project</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Project Image */}
        <div className="relative">
          <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-soft">
            <Image
              src={project?.image}
              alt={project?.title}
              className="w-full h-full object-cover"
            />
            {project?.status && (
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project?.status === 'Live' ?'bg-success text-success-foreground' 
                    : project?.status === 'In Progress' ?'bg-warning text-warning-foreground' :'bg-muted text-muted-foreground'
                }`}>
                  {project?.status}
                </span>
              </div>
            )}
          </div>
          
          {/* Floating Elements */}
          <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full animate-pulse-slow"></div>
          <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full animate-float"></div>
        </div>

        {/* Project Content */}
        <div>
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
            {project?.title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            {project?.description}
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-card/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Calendar" size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Timeline</span>
              </div>
              <p className="font-semibold">{project?.timeline}</p>
            </div>
            <div className="bg-card/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Team</span>
              </div>
              <p className="font-semibold">{project?.teamSize}</p>
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {project?.technologies?.slice(0, 4)?.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-lg font-medium"
                >
                  {tech}
                </span>
              ))}
              {project?.technologies?.length > 4 && (
                <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-lg">
                  +{project?.technologies?.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              variant="default"
              iconName="Eye"
              iconPosition="left"
              onClick={() => onViewDetails(project)}
            >
              View Details
            </Button>
            {project?.liveUrl && (
              <Button
                variant="outline"
                iconName="ExternalLink"
                iconPosition="right"
                onClick={() => window.open(project?.liveUrl, '_blank')}
              >
                Live Demo
              </Button>
            )}
            {project?.githubUrl && (
              <Button
                variant="ghost"
                iconName="Github"
                iconPosition="left"
                onClick={() => window.open(project?.githubUrl, '_blank')}
              >
                Source Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedProject;