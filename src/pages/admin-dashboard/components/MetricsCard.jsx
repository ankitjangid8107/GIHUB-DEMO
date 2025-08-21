import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, change, changeType, icon, color = "primary" }) => {
  const getColorClasses = (colorType) => {
    const colors = {
      primary: "from-primary to-secondary",
      success: "from-emerald-500 to-green-600",
      warning: "from-amber-500 to-orange-600",
      error: "from-red-500 to-pink-600",
      info: "from-cyan-500 to-blue-600"
    };
    return colors?.[colorType] || colors?.primary;
  };

  const getChangeColor = (type) => {
    return type === 'increase' ? 'text-emerald-600' : 'text-red-500';
  };

  return (
    <div className="glass-card hover-lift">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getColorClasses(color)} flex items-center justify-center shadow-soft`}>
          <Icon name={icon} size={24} className="text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${getChangeColor(changeType)}`}>
          <Icon 
            name={changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'} 
            size={16} 
          />
          <span>{change}</span>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-1">
          {value}
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          {title}
        </p>
      </div>
    </div>
  );
};

export default MetricsCard;