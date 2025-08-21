import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import ContentManager from './components/ContentManager';
import AnalyticsChart from './components/AnalyticsChart';
import NotificationPanel from './components/NotificationPanel';
import UserInteractions from './components/UserInteractions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simulate loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => {
      clearInterval(timer);
      clearTimeout(loadingTimer);
    };
  }, []);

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
      title: "Blog Engagement",
      value: "3,429",
      change: "+18.2%",
      changeType: "increase",
      icon: "MessageCircle",
      color: "success"
    },
    {
      title: "Contact Forms",
      value: "156",
      change: "+12.8%",
      changeType: "increase",
      icon: "Mail",
      color: "warning"
    },
    {
      title: "Resume Downloads",
      value: "89",
      change: "+45.3%",
      changeType: "increase",
      icon: "Download",
      color: "info"
    }
  ];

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-heading font-bold text-foreground mb-2">
            Loading Admin Dashboard
          </h2>
          <p className="text-muted-foreground">
            Preparing your command center...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Admin Dashboard - Ankit Jangid Portfolio</title>
        <meta name="description" content="Comprehensive admin dashboard for managing portfolio content, analytics, and user interactions." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-3xl font-heading font-bold text-gradient mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, Ankit! Here's what's happening with your portfolio.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="text-sm text-muted-foreground">
                  {formatTime(currentTime)}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RefreshCw"
                    iconPosition="left"
                  >
                    Refresh Data
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Settings"
                    iconPosition="left"
                  >
                    Settings
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <AnalyticsChart />
              <ContentManager />
              <UserInteractions />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <NotificationPanel />
              <ActivityFeed />
              <QuickActions />
            </div>
          </div>

          {/* System Status */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-heading font-bold text-foreground">
                System Status
              </h2>
              <div className="flex items-center space-x-2 text-sm text-emerald-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span>All Systems Operational</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Icon name="Server" size={20} className="text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Server Status</h3>
                  <p className="text-sm text-emerald-600">Online • 99.9% uptime</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon name="Database" size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Database</h3>
                  <p className="text-sm text-blue-600">Connected • 2.3GB used</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={20} className="text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Security</h3>
                  <p className="text-sm text-purple-600">Protected • SSL Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          variant="default"
          size="lg"
          iconName="Plus"
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-shadow"
          onClick={() => console.log("Quick create action")}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;