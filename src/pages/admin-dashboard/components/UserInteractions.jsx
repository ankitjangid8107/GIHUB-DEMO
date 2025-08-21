import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const UserInteractions = () => {
  const [activeTab, setActiveTab] = useState('contacts');
  const [searchTerm, setSearchTerm] = useState('');

  const contacts = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@techcorp.com",
      company: "TechCorp Inc.",
      subject: "E-commerce Development Project",
      message: "Hi Ankit, we're looking for a full-stack developer to build a modern e-commerce platform. Your portfolio shows exactly the kind of work we need. Would you be available for a consultation call next week?",
      timestamp: new Date(Date.now() - 120000),
      status: "new",
      priority: "high"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      email: "m.rodriguez@startup.io",
      company: "StartupIO",
      subject: "React Consulting Opportunity",
      message: "We need help optimizing our React application performance. Your blog post on React optimization was incredibly helpful. Can we discuss a consulting arrangement?",
      timestamp: new Date(Date.now() - 3600000),
      status: "replied",
      priority: "medium"
    },
    {
      id: 3,
      name: "Emily Chen",
      email: "emily@designstudio.com",
      company: "Creative Design Studio",
      subject: "Collaboration Inquiry",
      message: "Love your portfolio! We\'re a design agency looking for a reliable developer partner. Would you be interested in discussing potential collaboration opportunities?",
      timestamp: new Date(Date.now() - 86400000),
      status: "archived",
      priority: "low"
    }
  ];

  const comments = [
    {
      id: 1,
      author: "Alex Martinez",
      email: "alex@developer.com",
      post: "React Performance Optimization Tips",
      comment: "Excellent article! The lazy loading technique you mentioned saved us 40% on our bundle size. Do you have any recommendations for optimizing server-side rendering?",
      timestamp: new Date(Date.now() - 1800000),
      status: "approved",
      likes: 12
    },
    {
      id: 2,
      author: "Jessica Wong",
      email: "jessica.wong@gmail.com",
      post: "Building Scalable Node.js Applications",
      comment: "This is exactly what I needed for my current project. The microservices architecture pattern you described is brilliant. Thank you for sharing!",
      timestamp: new Date(Date.now() - 7200000),
      status: "approved",
      likes: 8
    },
    {
      id: 3,
      author: "David Kim",
      email: "david.kim@tech.com",
      post: "Modern CSS Techniques for 2025",
      comment: "Great insights on CSS Grid and Flexbox combinations. However, I think there might be a small typo in the third code example. Could you double-check?",
      timestamp: new Date(Date.now() - 172800000),
      status: "pending",
      likes: 3
    }
  ];

  const subscribers = [
    {
      id: 1,
      email: "john.doe@example.com",
      name: "John Doe",
      subscribed: new Date(Date.now() - 2592000000),
      status: "active",
      engagement: "high"
    },
    {
      id: 2,
      email: "jane.smith@company.com",
      name: "Jane Smith",
      subscribed: new Date(Date.now() - 1296000000),
      status: "active",
      engagement: "medium"
    },
    {
      id: 3,
      email: "bob.wilson@startup.com",
      name: "Bob Wilson",
      subscribed: new Date(Date.now() - 604800000),
      status: "inactive",
      engagement: "low"
    }
  ];

  const tabs = [
    { id: 'contacts', label: 'Contact Forms', icon: 'Mail', count: contacts?.length },
    { id: 'comments', label: 'Blog Comments', icon: 'MessageCircle', count: comments?.length },
    { id: 'subscribers', label: 'Subscribers', icon: 'Users', count: subscribers?.length }
  ];

  const getStatusColor = (status) => {
    const colors = {
      new: "bg-blue-100 text-blue-800",
      replied: "bg-green-100 text-green-800",
      archived: "bg-gray-100 text-gray-600",
      approved: "bg-emerald-100 text-emerald-800",
      pending: "bg-amber-100 text-amber-800",
      active: "bg-green-100 text-green-800",
      inactive: "bg-red-100 text-red-600"
    };
    return colors?.[status] || colors?.new;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: "border-l-red-500",
      medium: "border-l-amber-500",
      low: "border-l-gray-400"
    };
    return colors?.[priority] || colors?.low;
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(date);
  };

  const filteredData = () => {
    const data = activeTab === 'contacts' ? contacts : 
                 activeTab === 'comments' ? comments : subscribers;
    
    if (!searchTerm) return data;
    
    return data?.filter(item => {
      const searchFields = activeTab === 'contacts' 
        ? [item?.name, item?.email, item?.subject, item?.company]
        : activeTab === 'comments'
        ? [item?.author, item?.post, item?.comment]
        : [item?.name, item?.email];
      
      return searchFields?.some(field => 
        field?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    });
  };

  const renderContactsContent = () => (
    <div className="space-y-4">
      {filteredData()?.map((contact) => (
        <div key={contact?.id} className={`p-4 border-l-4 border border-border rounded-lg hover:border-primary/50 transition-colors ${getPriorityColor(contact?.priority)}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-medium text-foreground">{contact?.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact?.status)}`}>
                  {contact?.status}
                </span>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>{contact?.email} • {contact?.company}</p>
                <p className="font-medium text-foreground">{contact?.subject}</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatDate(contact?.timestamp)}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {contact?.message}
          </p>
          
          <div className="flex items-center space-x-2">
            <Button variant="default" size="sm" iconName="Reply">
              Reply
            </Button>
            <Button variant="outline" size="sm" iconName="Archive">
              Archive
            </Button>
            <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderCommentsContent = () => (
    <div className="space-y-4">
      {filteredData()?.map((comment) => (
        <div key={comment?.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-medium text-foreground">{comment?.author}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(comment?.status)}`}>
                  {comment?.status}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>{comment?.email}</p>
                <p className="font-medium text-primary">on "{comment?.post}"</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatDate(comment?.timestamp)}
            </span>
          </div>
          
          <p className="text-sm text-foreground mb-4">
            {comment?.comment}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button variant="default" size="sm" iconName="Check">
                Approve
              </Button>
              <Button variant="outline" size="sm" iconName="Reply">
                Reply
              </Button>
              <Button variant="ghost" size="sm" iconName="Trash2" />
            </div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Icon name="Heart" size={14} />
              <span>{comment?.likes}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSubscribersContent = () => (
    <div className="space-y-4">
      {filteredData()?.map((subscriber) => (
        <div key={subscriber?.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-medium text-foreground">{subscriber?.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subscriber?.status)}`}>
                  {subscriber?.status}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  subscriber?.engagement === 'high' ? 'bg-green-100 text-green-800' :
                  subscriber?.engagement === 'medium'? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-600'
                }`}>
                  {subscriber?.engagement} engagement
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>{subscriber?.email}</p>
                <p>Subscribed: {formatDate(subscriber?.subscribed)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Mail">
                Email
              </Button>
              <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-foreground">
          User Interactions
        </h2>
        <div className="flex items-center space-x-3">
          <Input
            placeholder="Search interactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-64"
          />
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
        </div>
      </div>
      <div className="border-b border-border mb-6">
        <nav className="flex space-x-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                {tab?.count}
              </span>
            </button>
          ))}
        </nav>
      </div>
      <div className="max-h-96 overflow-y-auto custom-scrollbar">
        {activeTab === 'contacts' && renderContactsContent()}
        {activeTab === 'comments' && renderCommentsContent()}
        {activeTab === 'subscribers' && renderSubscribersContent()}
      </div>
    </div>
  );
};

export default UserInteractions;