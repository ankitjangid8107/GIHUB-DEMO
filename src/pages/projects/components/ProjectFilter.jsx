import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectFilter = ({ 
  filters, 
  activeFilters, 
  onFilterChange, 
  searchQuery, 
  onSearchChange,
  onClearFilters 
}) => {
  const filterCategories = [
    {
      key: 'technology',
      label: 'Technology',
      icon: 'Code',
      options: filters?.technologies
    },
    {
      key: 'category',
      label: 'Category',
      icon: 'Folder',
      options: filters?.categories
    },
    {
      key: 'status',
      label: 'Status',
      icon: 'Activity',
      options: filters?.statuses
    }
  ];

  const hasActiveFilters = Object.values(activeFilters)?.some(arr => arr?.length > 0) || searchQuery;

  return (
    <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Icon 
          name="Search" 
          size={20} 
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder="Search projects by name, technology, or description..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
      {/* Filter Categories */}
      <div className="space-y-6">
        {filterCategories?.map((category) => (
          <div key={category?.key}>
            <div className="flex items-center space-x-2 mb-3">
              <Icon name={category?.icon} size={18} className="text-primary" />
              <h4 className="font-heading font-semibold text-foreground">
                {category?.label}
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {category?.options?.map((option) => {
                const isActive = activeFilters?.[category?.key]?.includes(option);
                return (
                  <motion.button
                    key={option}
                    onClick={() => onFilterChange(category?.key, option)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-soft'
                        : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {option}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-6 border-t border-border mt-6">
          <div className="text-sm text-muted-foreground">
            {Object.values(activeFilters)?.flat()?.length} filter(s) active
            {searchQuery && ' + search query'}
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="X"
            iconPosition="left"
            onClick={onClearFilters}
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectFilter;