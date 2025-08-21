import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-foreground">
                    {project?.title}
                  </h2>
                  <p className="text-muted-foreground mt-1">{project?.category}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <Icon name="X" size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="overflow-y-auto max-h-[calc(90vh-80px)] custom-scrollbar">
                <div className="p-6">
                  {/* Project Image */}
                  <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden mb-6">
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

                  {/* Project Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Calendar" size={18} className="text-primary" />
                        <h4 className="font-semibold">Timeline</h4>
                      </div>
                      <p className="text-muted-foreground">{project?.timeline}</p>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Users" size={18} className="text-primary" />
                        <h4 className="font-semibold">Team Size</h4>
                      </div>
                      <p className="text-muted-foreground">{project?.teamSize}</p>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Target" size={18} className="text-primary" />
                        <h4 className="font-semibold">Role</h4>
                      </div>
                      <p className="text-muted-foreground">{project?.role}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h3 className="text-xl font-heading font-bold mb-4">Project Overview</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {project?.fullDescription}
                    </p>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h3 className="text-xl font-heading font-bold mb-4 flex items-center space-x-2">
                        <Icon name="AlertCircle" size={20} className="text-warning" />
                        <span>Challenge</span>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project?.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-bold mb-4 flex items-center space-x-2">
                        <Icon name="CheckCircle" size={20} className="text-success" />
                        <span>Solution</span>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project?.solution}
                      </p>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h3 className="text-xl font-heading font-bold mb-4">Technologies Used</h3>
                    <div className="flex flex-wrap gap-3">
                      {project?.technologies?.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  {project?.features && (
                    <div className="mb-8">
                      <h3 className="text-xl font-heading font-bold mb-4">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project?.features?.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <Icon name="Check" size={16} className="text-success mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Results */}
                  {project?.results && (
                    <div className="mb-8">
                      <h3 className="text-xl font-heading font-bold mb-4">Results & Impact</h3>
                      <div className="bg-success/10 border border-success/20 rounded-xl p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {project?.results?.map((result, index) => (
                            <div key={index} className="text-center">
                              <div className="text-2xl font-bold text-success mb-1">
                                {result?.value}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {result?.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-border">
                    {project?.liveUrl && (
                      <Button
                        variant="default"
                        iconName="ExternalLink"
                        iconPosition="right"
                        onClick={() => window.open(project?.liveUrl, '_blank')}
                      >
                        View Live Site
                      </Button>
                    )}
                    {project?.githubUrl && (
                      <Button
                        variant="outline"
                        iconName="Github"
                        iconPosition="left"
                        onClick={() => window.open(project?.githubUrl, '_blank')}
                      >
                        View Code
                      </Button>
                    )}
                    {project?.caseStudyUrl && (
                      <Button
                        variant="secondary"
                        iconName="FileText"
                        iconPosition="left"
                        onClick={() => window.open(project?.caseStudyUrl, '_blank')}
                      >
                        Case Study
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;