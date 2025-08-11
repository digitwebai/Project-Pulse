

import React, { useMemo } from 'react';
import { Project, Task, TeamMember, TaskStatus, StoreFile } from '../types';
import TaskList from './TaskList';
import Card from './ui/Card';
import StaffFilter from './StaffFilter';

interface StaffTasksViewProps {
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

const StaffTasksView: React.FC<StaffTasksViewProps> = ({ 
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
    const activeTasks = tasks.filter(task => task.status !== TaskStatus.Completed);
    
    return activeTasks.sort((a, b) => {
        const assigneeA = a.assigneeId ? membersById[a.assigneeId] : null;
        const assigneeB = b.assigneeId ? membersById[b.assigneeId] : null;

        // 1. Unassigned tasks come first.
        if (!assigneeA && assigneeB) return -1;
        if (assigneeA && !assigneeB) return 1;

        // 2. If both are unassigned, sort by deadline.
        if (!assigneeA && !assigneeB) {
            return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        }
        
        // This is for TS, logic above ensures both are non-null
        if (!assigneeA || !assigneeB) return 0;

        // 3. Sort by assignee name.
        if (assigneeA.name !== assigneeB.name) {
            return assigneeA.name.localeCompare(assigneeB.name);
        }

        // 4. For the same assignee, sort by deadline.
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [tasks, membersById]);

  return (
    <div>
        <Card>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center px-6 pt-5 pb-4 border-b border-light-border dark:border-dark-border gap-4">
              <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">
                  All Active Tasks by Staff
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

export default StaffTasksView;