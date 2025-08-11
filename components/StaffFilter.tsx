
import React from 'react';
import { TeamMember } from '../types';
import { Icon } from './ui/Icon';

interface StaffFilterProps {
  teamMembers: TeamMember[];
  selectedId: string;
  onChange: (id: string) => void;
}

const StaffFilter: React.FC<StaffFilterProps> = ({ teamMembers, selectedId, onChange }) => {
  return (
    <div className="relative">
      <select
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full sm:w-56 bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border rounded-md pl-3 pr-10 py-2 text-sm text-light-text-primary dark:text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
        aria-label="Filter by staff member"
      >
        <option value="all">All Staff</option>
        <option value="unassigned">Unassigned</option>
        {teamMembers.map(member => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-light-text-secondary dark:text-dark-text-secondary">
        <Icon name="chevron-down" className="h-4 w-4" />
      </div>
    </div>
  );
};

export default StaffFilter;