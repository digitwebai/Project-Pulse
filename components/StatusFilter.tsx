
import React from 'react';
import { TaskStatus } from '../types';
import { Icon } from './ui/Icon';

interface StatusFilterProps {
  selectedStatus: string; // Can be 'all' or a TaskStatus
  onChange: (status: string) => void;
}

const StatusFilter: React.FC<StatusFilterProps> = ({ selectedStatus, onChange }) => {
  return (
    <div className="relative flex-grow sm:flex-grow-0">
      <Icon name="filter" className="pointer-events-none absolute inset-y-0 left-3 flex items-center h-full w-4 text-light-text-secondary dark:text-dark-text-secondary" />
      <select
        value={selectedStatus}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border rounded-md pl-9 pr-8 py-2 text-sm text-light-text-primary dark:text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
        aria-label="Filter by status"
      >
        <option value="all">All Statuses</option>
        {Object.values(TaskStatus).map(status => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-light-text-secondary dark:text-dark-text-secondary">
        <Icon name="chevron-down" className="h-4 w-4" />
      </div>
    </div>
  );
};

export default StatusFilter;