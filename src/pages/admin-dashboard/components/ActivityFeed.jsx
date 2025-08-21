import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: "contact",
      title: "New Contact Form Submission",
      description: "Sarah Johnson submitted a project inquiry",
      timestamp: "2 minutes ago",
      icon: "Mail",
      color: "primary"
    },
    {
      id: 2,
      type: "blog",
      title: "Blog Post Published",
      description: "React Performance Optimization Tips went live",
      timestamp: "1 hour ago",
      icon: "FileText",
      color: "success"
    },
    {
      id: 3,
      type: "recruiter",
      title: "Recruiter Inquiry",
      description: "TechCorp Inc. downloaded your resume",
      timestamp: "3 hours ago",
      icon: "Users",
      color: "warning"
    },
    {
      id: 4,
      type: "comment",
      title: "New Blog Comment",
      description: "Alex Martinez commented on your latest post",
      timestamp: "5 hours ago",
      icon: "MessageCircle",
      color: "info"
    },
    {
      id: 5,
      type: "portfolio",
      title: "Portfolio View Milestone",
      description: "Your portfolio reached 1,000 views this month",
      timestamp: "1 day ago",
      icon: "Eye",
      color: "success"
    }
  ];

  const getColorClasses = (colorType) => {
    const colors = {
      primary: "bg-primary/10 text-primary",
      success: "bg-emerald-500/10 text-emerald-600",
      warning: "bg-amber-500/10 text-amber-600",
      error: "bg-red-500/10 text-red-500",
      info: "bg-cyan-500/10 text-cyan-600"
    };
    return colors?.[colorType] || colors?.primary;
  };

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-foreground">
          Recent Activity
        </h2>
        <button className="text-sm text-primary hover:text-secondary transition-colors font-medium">
          View All
        </button>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(activity?.color)}`}>
              <Icon name={activity?.icon} size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-foreground mb-1">
                {activity?.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {activity?.description}
              </p>
              <span className="text-xs text-muted-foreground">
                {activity?.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;