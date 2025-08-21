import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProjectsSection = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <div className="glass-card mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-xl flex items-center justify-center">
            <Icon name="FolderOpen" size={20} className="text-white" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects?.map((project, index) => (
            <div 
              key={index} 
              className="bg-muted/30 rounded-lg overflow-hidden hover-lift transition-all duration-300 cursor-pointer"
              onClick={() => openProjectModal(project)}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project?.image}
                  alt={project?.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-body font-medium ${
                      project?.status === 'Completed' ? 'bg-success text-white' :
                      project?.status === 'In Progress'? 'bg-warning text-white' : 'bg-primary text-white'
                    }`}>
                      {project?.status}
                    </span>
                    <span className="px-2 py-1 bg-black/50 text-white rounded-full text-xs font-body">
                      {project?.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {project?.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4 line-clamp-3">
                  {project?.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project?.technologies?.slice(0, 3)?.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-body"
                    >
                      {tech}
                    </span>
                  ))}
                  {project?.technologies?.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-body">
                      +{project?.technologies?.length - 3} more
                    </span>
                  )}
                </div>

                {/* Project Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} />
                    <span>{project?.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} />
                    <span>{project?.teamSize} members</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
              <h2 className="text-2xl font-heading font-bold text-foreground">
                {selectedProject?.title}
              </h2>
              <button
                onClick={closeProjectModal}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Project Image */}
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden mb-6">
                <Image
                  src={selectedProject?.image}
                  alt={selectedProject?.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
                      Project Overview
                    </h3>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      {selectedProject?.fullDescription || selectedProject?.description}
                    </p>
                  </div>

                  {/* Key Features */}
                  {selectedProject?.features && (
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
                        Key Features
                      </h3>
                      <ul className="space-y-2">
                        {selectedProject?.features?.map((feature, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground font-body text-sm">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Challenges & Solutions */}
                  {selectedProject?.challenges && (
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
                        Challenges & Solutions
                      </h3>
                      <div className="space-y-3">
                        {selectedProject?.challenges?.map((challenge, index) => (
                          <div key={index} className="bg-muted/30 rounded-lg p-4">
                            <h4 className="font-body font-medium text-foreground mb-2">
                              {challenge?.problem}
                            </h4>
                            <p className="text-muted-foreground font-body text-sm">
                              {challenge?.solution}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Sidebar */}
                <div className="space-y-6">
                  {/* Project Info */}
                  <div className="bg-muted/30 rounded-lg p-4">
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                      Project Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground font-body text-sm">Status</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-body font-medium ${
                          selectedProject?.status === 'Completed' ? 'bg-success text-white' :
                          selectedProject?.status === 'In Progress'? 'bg-warning text-white' : 'bg-primary text-white'
                        }`}>
                          {selectedProject?.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground font-body text-sm">Duration</span>
                        <span className="text-foreground font-body text-sm">{selectedProject?.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground font-body text-sm">Team Size</span>
                        <span className="text-foreground font-body text-sm">{selectedProject?.teamSize} members</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground font-body text-sm">Role</span>
                        <span className="text-foreground font-body text-sm">{selectedProject?.role}</span>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="bg-muted/30 rounded-lg p-4">
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject?.technologies?.map((tech, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-body font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="space-y-3">
                    {selectedProject?.liveUrl && (
                      <a
                        href={selectedProject?.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground rounded-lg py-3 px-4 hover:bg-primary/90 transition-colors font-body font-medium"
                      >
                        <Icon name="ExternalLink" size={16} />
                        <span>View Live Project</span>
                      </a>
                    )}
                    {selectedProject?.githubUrl && (
                      <a
                        href={selectedProject?.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 bg-muted text-foreground rounded-lg py-3 px-4 hover:bg-muted/80 transition-colors font-body font-medium"
                      >
                        <Icon name="Github" size={16} />
                        <span>View Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsSection;