import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Icon from '../../components/AppIcon';

const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);

  // Portfolio content state
  const [portfolioContent, setPortfolioContent] = useState({
    hero: {
      title: "Ankit Jangid",
      subtitle: "Full Stack Developer",
      description: "Passionate about creating innovative web solutions"
    },
    about: {
      bio: "Experienced full-stack developer with expertise in modern web technologies",
      skills: ["React", "Node.js", "Python", "AWS", "Docker"]
    },
    contact: {
      email: "Ankitjangid81070@gmail.com",
      phone: "8107053411",
      location: "India"
    }
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleContentUpdate = (section, field, value) => {
    setPortfolioContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    alert('Portfolio updated successfully!');
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })?.format(date);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'content', label: 'Content Management', icon: 'Edit' },
    { id: 'projects', label: 'Projects', icon: 'FolderOpen' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const metricsData = [
    {
      title: "Portfolio Views",
      value: "12,847",
      change: "+23.5%",
      changeType: "increase",
      icon: "Eye",
      color: "primary"
    },
    {
      title: "Contact Forms",
      value: "156",
      change: "+12.8%",
      changeType: "increase",
      icon: "Mail",
      color: "success"
    },
    {
      title: "Resume Downloads",
      value: "89",
      change: "+45.3%",
      changeType: "increase",
      icon: "Download",
      color: "warning"
    },
    {
      title: "Project Views",
      value: "3,429",
      change: "+18.2%",
      changeType: "increase",
      icon: "FolderOpen",
      color: "info"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Admin Dashboard - Ankit Jangid Portfolio</title>
        <meta name="description" content="Comprehensive admin dashboard for managing portfolio content, analytics, and user interactions." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main className="pt-4 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-3xl font-heading font-bold text-gradient mb-2">
                  Portfolio Management
                </h1>
                <p className="text-muted-foreground">
                  Manage your portfolio content, track analytics, and monitor performance.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="text-sm text-muted-foreground">
                  {formatTime(currentTime)}
                </div>
                <Button
                  variant="default"
                  size="sm"
                  iconName="Save"
                  iconPosition="left"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="flex space-x-1 bg-muted p-1 rounded-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab.icon} size={16} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div>
                {/* Metrics Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {metricsData.map((metric, index) => (
                    <div key={index} className="glass-card p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-${metric.color}-100 rounded-lg flex items-center justify-center`}>
                          <Icon name={metric.icon} size={24} className={`text-${metric.color}-600`} />
                        </div>
                        <span className={`text-sm font-medium text-${metric.color}-600`}>
                          {metric.change}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-1">
                        {metric.value}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {metric.title}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="glass-card p-6">
                  <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                    Quick Actions
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      variant="outline"
                      iconName="Edit"
                      iconPosition="left"
                      onClick={() => setActiveTab('content')}
                    >
                      Edit Content
                    </Button>
                    <Button
                      variant="outline"
                      iconName="FolderPlus"
                      iconPosition="left"
                      onClick={() => setActiveTab('projects')}
                    >
                      Add Project
                    </Button>
                    <Button
                      variant="outline"
                      iconName="BarChart3"
                      iconPosition="left"
                      onClick={() => setActiveTab('analytics')}
                    >
                      View Analytics
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Content Management Tab */}
            {activeTab === 'content' && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="glass-card p-6">
                  <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                    Hero Section
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Title
                      </label>
                      <Input
                        value={portfolioContent.hero.title}
                        onChange={(e) => handleContentUpdate('hero', 'title', e.target.value)}
                        placeholder="Enter title"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Subtitle
                      </label>
                      <Input
                        value={portfolioContent.hero.subtitle}
                        onChange={(e) => handleContentUpdate('hero', 'subtitle', e.target.value)}
                        placeholder="Enter subtitle"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Description
                    </label>
                    <textarea
                      value={portfolioContent.hero.description}
                      onChange={(e) => handleContentUpdate('hero', 'description', e.target.value)}
                      placeholder="Enter description"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={3}
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="glass-card p-6">
                  <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input
                        value={portfolioContent.contact.email}
                        onChange={(e) => handleContentUpdate('contact', 'email', e.target.value)}
                        placeholder="Enter email"
                        type="email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        value={portfolioContent.contact.phone}
                        onChange={(e) => handleContentUpdate('contact', 'phone', e.target.value)}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Location
                    </label>
                    <Input
                      value={portfolioContent.contact.location}
                      onChange={(e) => handleContentUpdate('contact', 'location', e.target.value)}
                      placeholder="Enter location"
                    />
                  </div>
                </div>

                {/* About Section */}
                <div className="glass-card p-6">
                  <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                    About Section
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Bio
                    </label>
                    <textarea
                      value={portfolioContent.about.bio}
                      onChange={(e) => handleContentUpdate('about', 'bio', e.target.value)}
                      placeholder="Enter bio"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-heading font-bold text-foreground">
                    Project Management
                  </h2>
                  <Button
                    variant="default"
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Add New Project
                  </Button>
                </div>
                <p className="text-muted-foreground">
                  Project management features coming soon...
                </p>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="glass-card p-6">
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                  Analytics Dashboard
                </h2>
                <p className="text-muted-foreground">
                  Detailed analytics and insights coming soon...
                </p>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="glass-card p-6">
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                  Admin Settings
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Admin Username
                    </label>
                    <Input
                      value="admin"
                      disabled
                      className="bg-muted"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Change Password
                    </label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                    />
                  </div>
                  <Button
                    variant="outline"
                    iconName="LogOut"
                    iconPosition="left"
                    onClick={() => window.adminLogout && window.adminLogout()}
                  >
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard; 