
import React, { useMemo, useState } from 'react';
import { Project, Task, TeamMember, TaskStatus, StoreFile } from '../types';
import TaskList from './TaskList';
import Card from './ui/Card';
import StaffFilter from './StaffFilter';
import StatusFilter from './StatusFilter';

interface AllTasksViewProps {
  tasks: Task[];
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

const AllTasksView: React.FC<AllTasksViewProps> = ({ 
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
  const [statusFilter, setStatusFilter] = useState('all');

  const sortedTasks = useMemo(() => {
    const statusFilteredTasks = statusFilter === 'all'
      ? tasks
      : tasks.filter(task => task.status === statusFilter);

    const statusOrder: Record<TaskStatus, number> = {
      [TaskStatus.InProgress]: 1,
      [TaskStatus.OnHold]: 2,
      [TaskStatus.Blocked]: 3,
      [TaskStatus.NotStarted]: 4,
      [TaskStatus.Completed]: 5,
      [TaskStatus.Mitigated]: 6,
    };

    return [...statusFilteredTasks].sort((a, b) => {
      // Sort by status first
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (statusDiff !== 0) {
        return statusDiff;
      }
      // Then sort by deadline ascending (earliest first)
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [tasks, statusFilter]);

  return (
    <div className="animate-fade-in">
        <Card>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center px-6 pt-5 pb-4 border-b border-light-border dark:border-dark-border gap-4">
              <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">
                  All Tasks
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <StatusFilter
                    selectedStatus={statusFilter}
                    onChange={setStatusFilter}
                />
                <StaffFilter
                  teamMembers={teamMembers}
                  selectedId={staffFilterId}
                  onChange={onStaffFilterChange}
                />
              </div>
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
                showExtendedColumns={true}
                onOpenFile={onOpenFile}
            />
        </Card>
    </div>
  );
};

export default AllTasksView;