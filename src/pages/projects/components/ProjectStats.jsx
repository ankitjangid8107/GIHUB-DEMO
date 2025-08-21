import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ProjectStats = ({ stats }) => {
  const statItems = [
    {
      icon: 'FolderOpen',
      label: 'Total Projects',
      value: stats?.totalProjects,
      color: 'text-primary'
    },
    {
      icon: 'Globe',
      label: 'Live Projects',
      value: stats?.liveProjects,
      color: 'text-success'
    },
    {
      icon: 'Code',
      label: 'Technologies',
      value: stats?.technologies,
      color: 'text-accent'
    },
    {
      icon: 'Users',
      label: 'Clients Served',
      value: stats?.clients,
      color: 'text-secondary'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems?.map((item, index) => (
        <motion.div
          key={item?.label}
          className="bg-card rounded-xl p-6 text-center shadow-soft hover-lift"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-muted/50 mb-3 ${item?.color}`}>
            <Icon name={item?.icon} size={24} />
          </div>
          <div className="text-2xl font-heading font-bold text-foreground mb-1">
            {item?.value}
          </div>
          <div className="text-sm text-muted-foreground">
            {item?.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectStats;