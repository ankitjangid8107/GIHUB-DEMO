import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsChart = () => {
  const [activeChart, setActiveChart] = useState('views');

  const viewsData = [
    { name: 'Jan', views: 1200, visitors: 800 },
    { name: 'Feb', views: 1900, visitors: 1200 },
    { name: 'Mar', views: 2400, visitors: 1600 },
    { name: 'Apr', views: 2100, visitors: 1400 },
    { name: 'May', views: 2800, visitors: 1800 },
    { name: 'Jun', views: 3200, visitors: 2100 },
    { name: 'Jul', views: 3600, visitors: 2400 }
  ];

  const engagementData = [
    { name: 'Blog Posts', value: 45, color: '#6366f1' },
    { name: 'Projects', value: 30, color: '#7c3aed' },
    { name: 'Resume', value: 15, color: '#06b6d4' },
    { name: 'Contact', value: 10, color: '#10b981' }
  ];

  const performanceData = [
    { name: 'Mon', bounce: 32, engagement: 68 },
    { name: 'Tue', bounce: 28, engagement: 72 },
    { name: 'Wed', bounce: 35, engagement: 65 },
    { name: 'Thu', bounce: 30, engagement: 70 },
    { name: 'Fri', bounce: 25, engagement: 75 },
    { name: 'Sat', bounce: 40, engagement: 60 },
    { name: 'Sun', bounce: 38, engagement: 62 }
  ];

  const chartOptions = [
    { id: 'views', label: 'Portfolio Views', icon: 'Eye' },
    { id: 'engagement', label: 'Page Engagement', icon: 'PieChart' },
    { id: 'performance', label: 'Performance Metrics', icon: 'TrendingUp' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-3 border border-border rounded-lg shadow-lg">
          <p className="font-medium text-foreground">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.dataKey}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (activeChart) {
      case 'views':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={viewsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="visitors" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'engagement':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={engagementData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {engagementData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        );
      
      case 'performance':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="bounce" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-foreground">
          Analytics Overview
        </h2>
        <div className="flex items-center space-x-2">
          {chartOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => setActiveChart(option?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeChart === option?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={option?.icon} size={16} />
              <span className="hidden sm:inline">{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mb-4">
        {renderChart()}
      </div>
      {activeChart === 'engagement' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {engagementData?.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item?.color }}
              />
              <div>
                <p className="text-sm font-medium text-foreground">{item?.name}</p>
                <p className="text-xs text-muted-foreground">{item?.value}%</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeChart === 'performance' && (
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div>
              <p className="text-sm font-medium text-foreground">Bounce Rate</p>
              <p className="text-xs text-muted-foreground">Lower is better</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <div>
              <p className="text-sm font-medium text-foreground">Engagement</p>
              <p className="text-xs text-muted-foreground">Higher is better</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsChart;