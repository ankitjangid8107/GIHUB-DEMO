import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "contact",
      title: "New Contact Form Submission",
      message: "Sarah Johnson from TechCorp submitted a project inquiry about e-commerce development",
      timestamp: new Date(Date.now() - 120000),
      read: false,
      priority: "high"
    },
    {
      id: 2,
      type: "comment",
      title: "New Blog Comment",
      message: "Alex Martinez commented on \'React Performance Optimization Tips'",
      timestamp: new Date(Date.now() - 1800000),
      read: false,
      priority: "medium"
    },
    {
      id: 3,
      type: "recruiter",
      title: "Resume Downloaded",
      message: "Microsoft Talent Acquisition team downloaded your resume",
      timestamp: new Date(Date.now() - 10800000),
      read: true,
      priority: "high"
    },
    {
      id: 4,
      type: "system",
      title: "Backup Completed",
      message: "Weekly content backup completed successfully",
      timestamp: new Date(Date.now() - 86400000),
      read: true,
      priority: "low"
    },
    {
      id: 5,
      type: "analytics",
      title: "Traffic Milestone",
      message: "Your portfolio reached 5,000 monthly views!",
      timestamp: new Date(Date.now() - 172800000),
      read: true,
      priority: "medium"
    }
  ]);

  const getNotificationIcon = (type) => {
    const icons = {
      contact: "Mail",
      comment: "MessageCircle",
      recruiter: "Users",
      system: "Settings",
      analytics: "TrendingUp"
    };
    return icons?.[type] || "Bell";
  };

  const getNotificationColor = (type, priority) => {
    if (priority === "high") return "text-red-600 bg-red-50";
    if (priority === "medium") return "text-amber-600 bg-amber-50";
    return "text-primary bg-primary/10";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: "bg-red-500",
      medium: "bg-amber-500",
      low: "bg-gray-400"
    };
    return colors?.[priority] || colors?.low;
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev?.map(notif =>
        notif?.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(notif => ({ ...notif, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev?.filter(notif => notif?.id !== id));
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h2 className="text-xl font-heading font-bold text-foreground">
            Notifications
          </h2>
          {unreadCount > 0 && (
            <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="CheckCheck"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
          >
            Settings
          </Button>
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
        {notifications?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        ) : (
          notifications?.map((notification) => (
            <div
              key={notification?.id}
              className={`p-4 rounded-lg border transition-all hover:border-primary/50 ${
                notification?.read 
                  ? 'border-border bg-background' :'border-primary/20 bg-primary/5'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getNotificationColor(notification?.type, notification?.priority)}`}>
                  <Icon name={getNotificationIcon(notification?.type)} size={18} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className={`text-sm font-medium ${notification?.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {notification?.title}
                    </h3>
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification?.priority)}`} />
                  </div>
                  
                  <p className={`text-sm mb-2 ${notification?.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {notification?.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(notification?.timestamp)}
                    </span>
                    
                    <div className="flex items-center space-x-1">
                      {!notification?.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Check"
                          onClick={() => markAsRead(notification?.id)}
                          className="h-6 w-6 p-0"
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="X"
                        onClick={() => deleteNotification(notification?.id)}
                        className="h-6 w-6 p-0 text-muted-foreground hover:text-red-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {notifications?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            fullWidth
            iconName="Archive"
            iconPosition="left"
          >
            View All Notifications
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;