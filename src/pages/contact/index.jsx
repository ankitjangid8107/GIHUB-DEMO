import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import FAQ from './components/FAQ';
import LocationMap from './components/LocationMap';
import Icon from '../../components/AppIcon';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact - Ankit Jangid | Let's Work Together</title>
        <meta 
          name="description" 
          content="Get in touch with Ankit Jangid for web development projects, consulting, or collaboration. Available for new projects with 24-hour response time." 
        />
        <meta name="keywords" content="contact, hire developer, web development, consultation, project inquiry" />
        <meta property="og:title" content="Contact - Ankit Jangid | Let's Work Together" />
        <meta property="og:description" content="Ready to bring your project to life? Contact Ankit Jangid for professional web development services." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span>Available for new projects</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-gradient mb-6">
                Let's Create Something
                <br />
                <span className="text-foreground">Amazing Together</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Ready to bring your vision to life? I'm here to help you build exceptional web experiences that drive results and delight users. Let's discuss your project and explore the possibilities.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Icon name="Clock" size={16} />
                  <span className="text-sm">24-hour response time</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full"></div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Icon name="Shield" size={16} />
                  <span className="text-sm">Free consultation</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full"></div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Icon name="Star" size={16} />
                  <span className="text-sm">98% client satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Form - Takes up 2 columns on large screens */}
              <div className="lg:col-span-2">
                <ContactForm />
              </div>

              {/* Contact Info - Takes up 1 column on large screens */}
              <div className="lg:col-span-1">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>

        {/* Location & Map Section */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <LocationMap />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <FAQ />
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="Mail" size={32} className="text-white" />
              </div>
              
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                Ready to Start Your Project?
              </h2>
              
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Don't let your great ideas wait. Whether you have a detailed plan or just a spark of inspiration, 
                I'm here to help you turn it into reality. Let's schedule a free consultation to discuss your vision.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  <Icon name="MessageSquare" size={20} />
                  <span>Send Message</span>
                </button>
                
                <button
                  onClick={() => window.location.href = 'mailto:Ankitjangid81070@gmail.com'}
                  className="inline-flex items-center space-x-2 border border-border px-6 py-3 rounded-lg font-medium hover:bg-muted transition-colors"
                >
                  <Icon name="Mail" size={20} />
                  <span>Email Directly</span>
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Prefer a different approach? Find me on{' '}
                  <button
                    onClick={() => window.open('https://linkedin.com/in/ankitjangid', '_blank')}
                    className="text-primary hover:text-primary/80 transition-colors underline"
                  >
                    LinkedIn
                  </button>
                  {' '}or{' '}
                  <button
                    onClick={() => window.open('https://github.com/ankitjangid', '_blank')}
                    className="text-primary hover:text-primary/80 transition-colors underline"
                  >
                    GitHub
                  </button>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-lg">AJ</span>
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-gradient">Ankit Jangid</h3>
                  <p className="text-sm text-muted-foreground">Full Stack Developer</p>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6">
                Building exceptional web experiences with modern technologies and thoughtful design.
              </p>

              <div className="flex items-center justify-center space-x-6 mb-8">
                <button
                  onClick={() => window.open('https://github.com/ankitjangid', '_blank')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name="Github" size={20} />
                </button>
                <button
                  onClick={() => window.open('https://linkedin.com/in/ankitjangid', '_blank')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name="Linkedin" size={20} />
                </button>
                <button
                  onClick={() => window.open('https://twitter.com/ankitjangid', '_blank')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name="Twitter" size={20} />
                </button>
                <button
                  onClick={() => window.location.href = 'mailto:Ankitjangid81070@gmail.com'}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name="Mail" size={20} />
                </button>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} Ankit Jangid. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ContactPage;