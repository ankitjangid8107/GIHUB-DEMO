import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    position: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        position: '',
        message: ''
      });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'ankit.jangid@email.com',
      href: 'mailto:ankit.jangid@email.com',
      description: 'Best for detailed inquiries'
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      description: 'Available Mon-Fri, 9AM-6PM EST'
    },
    {
      icon: 'Linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/ankitjangid',
      href: 'https://linkedin.com/in/ankitjangid',
      description: 'Professional networking'
    },
    {
      icon: 'Calendar',
      label: 'Schedule Meeting',
      value: 'Book a 30-min call',
      href: '#',
      description: 'Direct calendar booking'
    }
  ];

  return (
    <div className="glass-card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-success to-primary rounded-xl flex items-center justify-center">
          <Icon name="MessageCircle" size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Let's Connect
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Methods */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Get in Touch
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              I'm always interested in new opportunities and exciting projects. Whether you're a recruiter, potential client, or fellow developer, 
              I'd love to hear from you.
            </p>
          </div>

          <div className="space-y-4">
            {contactMethods?.map((method, index) => (
              <a
                key={index}
                href={method?.href}
                target={method?.href?.startsWith('http') ? '_blank' : '_self'}
                rel={method?.href?.startsWith('http') ? 'noopener noreferrer' : ''}
                className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg hover-lift transition-all duration-300"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={method?.icon} size={18} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-body font-semibold text-foreground mb-1">
                    {method?.label}
                  </h4>
                  <p className="text-primary font-body text-sm mb-1">
                    {method?.value}
                  </p>
                  <p className="text-muted-foreground font-body text-xs">
                    {method?.description}
                  </p>
                </div>
                <Icon name="ExternalLink" size={16} className="text-muted-foreground" />
              </a>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Response Time
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-heading font-bold text-primary mb-1">
                  &lt; 24h
                </div>
                <div className="text-sm text-muted-foreground font-body">
                  Email Response
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-heading font-bold text-primary mb-1">
                  Same Day
                </div>
                <div className="text-sm text-muted-foreground font-body">
                  Phone Calls
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
            Send a Message
          </h3>
          
          {submitStatus === 'success' && (
            <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-success font-body text-sm">
                  Message sent successfully! I'll get back to you soon.
                </span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                name="name"
                value={formData?.name}
                onChange={handleInputChange}
                placeholder="Your full name"
                required
              />
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                placeholder="your.email@company.com"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company"
                type="text"
                name="company"
                value={formData?.company}
                onChange={handleInputChange}
                placeholder="Your company name"
              />
              <Input
                label="Position"
                type="text"
                name="position"
                value={formData?.position}
                onChange={handleInputChange}
                placeholder="Your job title"
              />
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData?.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Tell me about your project, opportunity, or how I can help..."
                required
              />
            </div>

            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isSubmitting}
              iconName="Send"
              iconPosition="right"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending Message...' : 'Send Message'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={16} className="text-primary mt-0.5" />
              <div>
                <p className="text-sm font-body text-foreground font-medium mb-1">
                  Privacy Protected
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  Your information is secure and will only be used to respond to your inquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;