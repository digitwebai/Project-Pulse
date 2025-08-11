

import React, { useMemo } from 'react';
import { Project, Task, TeamMember, TaskStatus, StoreFile } from '../types';
import TaskList from './TaskList';
import Card from './ui/Card';
import StaffFilter from './StaffFilter';

interface NotStartedTasksViewProps {
  tasks: Task[]; // These will be pre-filtered
  teamMembers: TeamMember[];
  membersById: Record<string, TeamMember>;
  projectsById: Record<string, Project>;
  onUpdateTask: (taskId: string, updates: Partial<Omit<Task, 'id'>>) => void;
  onCompleteRequest: (task: Task) => void;
  onRequestStatusUpdate: (task: Task, newStatus: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  currentUser: TeamMember | null;
  staffFilterId: string;
  onStaffFilterChange: (id: string) => void;
  membersOnLeaveToday: Set<string>;
  onOpenFile: (file: StoreFile) => void;
}

const NotStartedTasksView: React.FC<NotStartedTasksViewProps> = ({ 
  tasks, 
  teamMembers, 
  membersById, 
  projectsById, 
  onUpdateTask,
  onCompleteRequest,
  onRequestStatusUpdate,
  onDeleteTask, 
  currentUser,
  staffFilterId,
  onStaffFilterChange,
  membersOnLeaveToday,
  onOpenFile
}) => {
  const sortedTasks = useMemo(() => {
    // The tasks are already filtered, just sort them by deadline
    return [...tasks].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
  }, [tasks]);

  return (
    <div>
        <Card>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center px-6 pt-5 pb-4 border-b border-light-border dark:border-dark-border gap-4">
              <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">
                  All Tasks Not Started
              </h2>
              <StaffFilter
                teamMembers={teamMembers}
                selectedId={staffFilterId}
                onChange={onStaffFilterChange}
              />
            </div>
            <TaskList
                tasks={sortedTasks}
                membersById={membersById}
                projectsById={projectsById}
                onUpdateTask={onUpdateTask}
                onCompleteRequest={onCompleteRequest}
                onRequestStatusUpdate={onRequestStatusUpdate}
                onDeleteTask={onDeleteTask}
                teamMembers={teamMembers}
                currentUser={currentUser}
                onOpenFile={onOpenFile}
            />
        </Card>
    </div>
  );
};

export default NotStartedTasksView;