import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: 'Mail',
      title: 'Email',
      value: 'Ankitjangid81070@gmail.com',
      description: 'Best for detailed project discussions',
      action: 'mailto:Ankitjangid81070@gmail.com',
      available: true
    },
    {
      icon: 'Phone',
      title: 'Phone',
      value: '+91 8107053411',
      description: 'Available Mon-Fri, 9 AM - 6 PM IST',
      action: 'tel:+918107053411',
      available: true
    },
    {
      icon: 'Linkedin',
      title: 'LinkedIn',
      value: 'linkedin.com/in/ankitjangid',
      description: 'Professional networking & updates',
      action: 'https://linkedin.com/in/ankitjangid',
      available: true
    },
    {
      icon: 'Calendar',
      title: 'Schedule Meeting',
      value: 'Book a 30-min consultation',
      description: 'Free discovery call for new projects',
      action: '#',
      available: true
    }
  ];

  const socialLinks = [
    { icon: 'Github', url: 'https://github.com/ankitjangid', label: 'GitHub' },
    { icon: 'Twitter', url: 'https://twitter.com/ankitjangid', label: 'Twitter' },
    { icon: 'Instagram', url: 'https://instagram.com/ankitjangid', label: 'Instagram' },
    { icon: 'Youtube', url: 'https://youtube.com/@ankitjangid', label: 'YouTube' }
  ];

  const handleContactClick = (action, title) => {
    if (action?.startsWith('mailto:') || action?.startsWith('tel:')) {
      window.location.href = action;
    } else if (action?.startsWith('http')) {
      window.open(action, '_blank');
    } else if (title === 'Schedule Meeting') {
      // Mock calendar booking
      alert('Calendar booking would open here. For demo purposes, please use the contact form or email directly.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="glass-card">
        <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
          Get In Touch
        </h3>
        <div className="space-y-4">
          {contactMethods?.map((method, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
              onClick={() => handleContactClick(method?.action, method?.title)}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                method?.available 
                  ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white' :'bg-muted text-muted-foreground'
              } transition-colors`}>
                <Icon name={method?.icon} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {method?.title}
                  </h4>
                  {method?.available && (
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                  )}
                </div>
                <p className="text-sm text-foreground mt-1">{method?.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{method?.description}</p>
              </div>
              <Icon 
                name="ExternalLink" 
                size={16} 
                className="text-muted-foreground group-hover:text-primary transition-colors" 
              />
            </div>
          ))}
        </div>
      </div>
      {/* Current Status */}
      <div className="glass-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
          <h3 className="text-xl font-heading font-bold text-foreground">
            Current Availability
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Status:</span>
            <span className="text-success font-medium">Available for new projects</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Response Time:</span>
            <span className="text-foreground font-medium">Within 24 hours</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Next Opening:</span>
            <span className="text-foreground font-medium">February 2025</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Preferred Projects:</span>
            <span className="text-foreground font-medium">Full-stack web apps</span>
          </div>
        </div>
      </div>
      {/* Social Media */}
      <div className="glass-card">
        <h3 className="text-xl font-heading font-bold text-foreground mb-4">
          Follow My Journey
        </h3>
        <p className="text-muted-foreground mb-6">
          Stay updated with my latest projects, insights, and tech adventures.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {socialLinks?.map((social, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              iconName={social?.icon}
              iconPosition="left"
              onClick={() => window.open(social?.url, '_blank')}
              className="justify-start"
            >
              {social?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Quick Stats */}
      <div className="glass-card">
        <h3 className="text-xl font-heading font-bold text-foreground mb-4">
          Quick Stats
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">24h</div>
            <div className="text-sm text-muted-foreground">Avg Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Projects Done</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">98%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">5★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;