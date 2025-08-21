import React from 'react';
import Icon from '../../../components/AppIcon';

const CertificationsSection = ({ certifications }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const isExpiringSoon = (expiryDate) => {
    if (!expiryDate || expiryDate === 'Never') return false;
    const expiry = new Date(expiryDate);
    const now = new Date();
    const sixMonthsFromNow = new Date(now.getTime() + (6 * 30 * 24 * 60 * 60 * 1000));
    return expiry <= sixMonthsFromNow && expiry > now;
  };

  const isExpired = (expiryDate) => {
    if (!expiryDate || expiryDate === 'Never') return false;
    const expiry = new Date(expiryDate);
    const now = new Date();
    return expiry < now;
  };

  const getCertificationStatus = (cert) => {
    if (isExpired(cert?.expiryDate)) {
      return { status: 'Expired', color: 'text-error', bgColor: 'bg-error/10' };
    }
    if (isExpiringSoon(cert?.expiryDate)) {
      return { status: 'Expiring Soon', color: 'text-warning', bgColor: 'bg-warning/10' };
    }
    return { status: 'Active', color: 'text-success', bgColor: 'bg-success/10' };
  };

  return (
    <div className="glass-card mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-warning to-accent rounded-xl flex items-center justify-center">
          <Icon name="Award" size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Certifications & Licenses
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications?.map((cert, index) => {
          const statusInfo = getCertificationStatus(cert);
          
          return (
            <div key={index} className="bg-muted/30 rounded-lg p-6 hover-lift transition-all duration-300">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Certificate" size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                      {cert?.name}
                    </h3>
                    <p className="text-primary font-body font-medium text-sm">
                      {cert?.issuer}
                    </p>
                  </div>
                </div>
                
                {/* Status Badge */}
                <span className={`px-2 py-1 rounded-full text-xs font-body font-medium ${statusInfo?.bgColor} ${statusInfo?.color}`}>
                  {statusInfo?.status}
                </span>
              </div>
              {/* Certification Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="Calendar" size={14} />
                    <span>Issued: {formatDate(cert?.issueDate)}</span>
                  </div>
                  {cert?.expiryDate && cert?.expiryDate !== 'Never' && (
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Icon name="Clock" size={14} />
                      <span>Expires: {formatDate(cert?.expiryDate)}</span>
                    </div>
                  )}
                  {cert?.expiryDate === 'Never' && (
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="Infinity" size={14} />
                      <span>No Expiry</span>
                    </div>
                  )}
                </div>

                {/* Credential ID */}
                {cert?.credentialId && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="Hash" size={14} className="text-muted-foreground" />
                    <span className="text-muted-foreground">ID: {cert?.credentialId}</span>
                  </div>
                )}

                {/* Description */}
                {cert?.description && (
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {cert?.description}
                  </p>
                )}

                {/* Skills Covered */}
                {cert?.skills && cert?.skills?.length > 0 && (
                  <div>
                    <h4 className="font-body font-medium text-foreground text-sm mb-2">
                      Skills Covered:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {cert?.skills?.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-body"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center space-x-3 pt-2">
                  {cert?.verificationUrl && (
                    <a
                      href={cert?.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm font-body font-medium transition-colors"
                    >
                      <Icon name="ExternalLink" size={14} />
                      <span>Verify</span>
                    </a>
                  )}
                  {cert?.certificateUrl && (
                    <a
                      href={cert?.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-secondary hover:text-secondary/80 text-sm font-body font-medium transition-colors"
                    >
                      <Icon name="Download" size={14} />
                      <span>Download</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Certification Summary */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-success mb-1">
              {certifications?.filter(cert => !isExpired(cert?.expiryDate))?.length}
            </div>
            <div className="text-sm text-muted-foreground font-body">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-warning mb-1">
              {certifications?.filter(cert => isExpiringSoon(cert?.expiryDate))?.length}
            </div>
            <div className="text-sm text-muted-foreground font-body">Expiring Soon</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {certifications?.filter(cert => cert?.expiryDate === 'Never')?.length}
            </div>
            <div className="text-sm text-muted-foreground font-body">Lifetime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">
              {certifications?.length}
            </div>
            <div className="text-sm text-muted-foreground font-body">Total</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationsSection;