import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ResumeHeader = ({ personalInfo, onDownloadPDF, onDownloadWord }) => {
  return (
    <div className="glass-card mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
        {/* Profile Image */}
        <div className="relative">
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl overflow-hidden shadow-soft">
            <Image
              src={personalInfo?.profileImage}
              alt={personalInfo?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center shadow-soft">
            <Icon name="Check" size={16} className="text-white" />
          </div>
        </div>

        {/* Personal Information */}
        <div className="flex-1">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-gradient mb-2">
            {personalInfo?.name}
          </h1>
          <p className="text-xl text-muted-foreground font-body mb-4">
            {personalInfo?.title}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <Icon name="Mail" size={18} className="text-primary" />
              <span className="text-sm font-body">{personalInfo?.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={18} className="text-primary" />
              <span className="text-sm font-body">{personalInfo?.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={18} className="text-primary" />
              <span className="text-sm font-body">{personalInfo?.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Globe" size={18} className="text-primary" />
              <a 
                href={personalInfo?.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-body text-primary hover:underline"
              >
                {personalInfo?.website}
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Linkedin" size={18} className="text-primary" />
              <a 
                href={personalInfo?.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-body text-primary hover:underline"
              >
                LinkedIn Profile
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Github" size={18} className="text-primary" />
              <a 
                href={personalInfo?.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-body text-primary hover:underline"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            {personalInfo?.summary}
          </p>
        </div>

        {/* Download Actions */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto lg:w-48">
          <Button
            variant="default"
            iconName="Download"
            iconPosition="left"
            onClick={onDownloadPDF}
            className="hover-lift"
          >
            Download PDF
          </Button>
          <Button
            variant="outline"
            iconName="FileText"
            iconPosition="left"
            onClick={onDownloadWord}
            className="hover-lift"
          >
            Download Word
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeHeader;