import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: "New Blog Post",
      description: "Create and publish a new article",
      icon: "Plus",
      variant: "default",
      onClick: () => console.log("Create blog post")
    },
    {
      id: 2,
      title: "Update Project",
      description: "Add or modify portfolio projects",
      icon: "FolderOpen",
      variant: "outline",
      onClick: () => console.log("Update project")
    },
    {
      id: 3,
      title: "Manage Resume",
      description: "Edit resume and generate PDF",
      icon: "FileText",
      variant: "outline",
      onClick: () => console.log("Manage resume")
    },
    {
      id: 4,
      title: "View Analytics",
      description: "Check detailed performance metrics",
      icon: "BarChart3",
      variant: "outline",
      onClick: () => console.log("View analytics")
    }
  ];

  return (
    <div className="glass-card">
      <h2 className="text-xl font-heading font-bold text-foreground mb-6">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions?.map((action) => (
          <div key={action?.id} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors hover-lift">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  iconName={action?.icon}
                  iconSize={16}
                  className="w-8 h-8 hover:bg-transparent"
                  onClick={action?.onClick}
                />
              </div>
              <h3 className="font-medium text-foreground">
                {action?.title}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {action?.description}
            </p>
            <Button
              variant={action?.variant}
              size="sm"
              iconName={action?.icon}
              iconPosition="left"
              onClick={action?.onClick}
              className="w-full"
            >
              {action?.title}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;