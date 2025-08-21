import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Project Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={project?.image}
          alt={project?.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Glassmorphism Overlay */}
        <motion.div
          className="absolute inset-0 glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <div className="text-center text-white p-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm opacity-80">Timeline</p>
                <p className="font-semibold">{project?.timeline}</p>
              </div>
              <div>
                <p className="text-sm opacity-80">Team Size</p>
                <p className="font-semibold">{project?.teamSize}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => onViewDetails(project)}
            >
              View Details
            </Button>
          </div>
        </motion.div>

        {/* Status Badge */}
        {project?.status && (
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              project?.status === 'Live' ?'bg-success text-success-foreground' 
                : project?.status === 'In Progress' ?'bg-warning text-warning-foreground' :'bg-muted text-muted-foreground'
            }`}>
              {project?.status}
            </span>
          </div>
        )}
      </div>
      {/* Project Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">
            {project?.title}
          </h3>
          <div className="flex items-center space-x-2">
            {project?.liveUrl && (
              <a
                href={project?.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={(e) => e?.stopPropagation()}
              >
                <Icon name="ExternalLink" size={16} />
              </a>
            )}
            {project?.githubUrl && (
              <a
                href={project?.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={(e) => e?.stopPropagation()}
              >
                <Icon name="Github" size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {project?.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project?.technologies?.slice(0, 3)?.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
          {project?.technologies?.length > 3 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
              +{project?.technologies?.length - 3} more
            </span>
          )}
        </div>

        {/* Project Metrics */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={14} />
              <span>{project?.year}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{project?.category}</span>
            </div>
          </div>
          {project?.featured && (
            <div className="flex items-center space-x-1 text-accent">
              <Icon name="Star" size={14} />
              <span className="text-xs font-medium">Featured</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;