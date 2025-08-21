import React from 'react';
import Icon from '../../../components/AppIcon';

const LocationMap = () => {
  // Coordinates for India (Mumbai area)
  const latitude = 19.0760;
  const longitude = 72.8777;
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241316.64332297544!2d72.74109795751231!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus`;

  const locationInfo = {
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    timezone: 'IST (UTC+5:30)',
    workingHours: 'Mon-Fri, 9 AM - 6 PM',
    remoteWork: 'Available worldwide'
  };

  return (
    <div className="glass-card">
      <div className="mb-6">
        <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
          Location & Availability
        </h3>
        <p className="text-muted-foreground">
          Based in India but working with clients globally through remote collaboration.
        </p>
      </div>
      {/* Map Container */}
      <div className="relative mb-6">
        <div className="w-full h-64 rounded-lg overflow-hidden border border-border">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Ankit Jangid Location - Mumbai, India"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapSrc}
            className="w-full h-full"
            onError={(e) => {
              console.log('Map failed to load, showing fallback');
              e.target.style.display = 'none';
            }}
          />
          {/* Fallback if map fails to load */}
          <div className="w-full h-64 bg-muted flex items-center justify-center">
            <div className="text-center">
              <Icon name="MapPin" size={48} className="text-primary mx-auto mb-4" />
              <p className="text-foreground font-medium">Mumbai, Maharashtra, India</p>
              <p className="text-muted-foreground text-sm">Remote work available worldwide</p>
            </div>
          </div>
        </div>
        
        {/* Map Overlay Info */}
        <div className="absolute top-4 left-4 glass-card p-3 max-w-xs">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="MapPin" size={16} className="text-primary" />
            <span className="font-medium text-foreground text-sm">Current Location</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {locationInfo?.city}, {locationInfo?.state}
          </p>
        </div>
      </div>
      {/* Location Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Icon name="MapPin" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Location</p>
              <p className="text-sm text-muted-foreground">
                {locationInfo?.city}, {locationInfo?.state}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Timezone</p>
              <p className="text-sm text-muted-foreground">{locationInfo?.timezone}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Working Hours</p>
              <p className="text-sm text-muted-foreground">{locationInfo?.workingHours}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Icon name="Globe" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Remote Work</p>
              <p className="text-sm text-muted-foreground">{locationInfo?.remoteWork}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Icon name="Wifi" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Connectivity</p>
              <p className="text-sm text-muted-foreground">High-speed fiber internet</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Icon name="Users" size={18} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Meetings</p>
              <p className="text-sm text-muted-foreground">Video calls preferred</p>
            </div>
          </div>
        </div>
      </div>
      {/* Time Zone Helper */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border">
        <div className="flex items-center space-x-3 mb-3">
          <Icon name="Clock" size={20} className="text-primary" />
          <h4 className="font-medium text-foreground">Current Time</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Mumbai (IST)</p>
            <p className="font-medium text-foreground">
              {new Date()?.toLocaleTimeString('en-US', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">New York (EST)</p>
            <p className="font-medium text-foreground">
              {new Date()?.toLocaleTimeString('en-US', {
                timeZone: 'America/New_York',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">London (GMT)</p>
            <p className="font-medium text-foreground">
              {new Date()?.toLocaleTimeString('en-US', {
                timeZone: 'Europe/London',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>
      </div>
      {/* Meeting Preference */}
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Video" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Preferred Meeting Times</h4>
            <p className="text-sm text-muted-foreground mb-3">
              I'm most available for calls and meetings during these hours (IST):
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Monday - Friday:</span>
                <span className="ml-2 text-foreground font-medium">9 AM - 6 PM</span>
              </div>
              <div>
                <span className="text-muted-foreground">Emergency:</span>
                <span className="ml-2 text-foreground font-medium">24/7 via email</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;