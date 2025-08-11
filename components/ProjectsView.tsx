



import React, { useState, useMemo } from 'react';
import { Project, ProjectStatus, Task, TaskStatus, Role, TeamMember } from '../types';
import Button from './ui/Button';
import Card from './ui/Card';
import { Icon } from './ui/Icon';
import Dropdown from './ui/Dropdown';

interface ProjectsViewProps {
  projects: Project[];
  tasks: Task[];
  membersById: Record<string, TeamMember>;
  onAddProject: () => void;
  onUpdateProjectStatus: (projectId: string, status: ProjectStatus) => void;
  onDeleteProject: (projectId: string) => void;
  onSelectProject: (projectId: string) => void;
  currentUser: TeamMember;
}

const HealthStatusIndicator: React.FC<{ status: 'Red' | 'Green' | 'Yellow' }> = ({ status }) => {
    const styles = {
        Red: {
            classes: 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300',
            dot: 'bg-red-500'
        },
        Green: {
            classes: 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300',
            dot: 'bg-green-500'
        },
        Yellow: {
            classes: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-800 dark:text-yellow-400',
            dot: 'bg-yellow-500'
        }
    };
    const currentStyle = styles[status];
    return (
        <span className={`inline-flex items-center gap-2 px-2.5 py-1 text-xs font-medium rounded-full ${currentStyle.classes}`}>
            <span className={`h-2 w-2 rounded-full ${currentStyle.dot}`}></span>
            {status === 'Red' ? 'Behind' : status === 'Green' ? 'On Time' : 'On Hold'}
        </span>
    );
};

const isAdmin = (role: Role) => [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader].includes(role);

const ProjectsView: React.FC<ProjectsViewProps> = ({ projects, tasks, membersById, onAddProject, onUpdateProjectStatus, onDeleteProject, onSelectProject, currentUser }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [healthFilter, setHealthFilter] = useState('all'); // 'all', 'ontime', 'onhold', 'behind'
  const [phaseFilter, setPhaseFilter] = useState('all');

  const canManageProjects = isAdmin(currentUser.role);
  
  const allPhases = useMemo(() => {
    const definedOrder = ['Planning', 'Design', 'Development', 'Testing', 'Implementation'];
    const phasesFromProjects = [...new Set(projects.map(p => p.phase))];
    
    return phasesFromProjects.sort((a, b) => {
        const indexA = definedOrder.indexOf(a);
        const indexB = definedOrder.indexOf(b);
        if (indexA === -1 && indexB === -1) return a.localeCompare(b);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
    });
  }, [projects]);

  const projectData = useMemo(() => {
    return projects.map(project => {
        const projectTasks = tasks.filter(t => t.projectId === project.id);
        const isBehind = projectTasks.some(t => new Date(t.deadline) < new Date() && t.status !== TaskStatus.Completed);
        const isOnHold = project.status === ProjectStatus.OnHold;

        const healthStatus: 'Red' | 'Green' | 'Yellow' = isOnHold ? 'Yellow' : (isBehind ? 'Red' : 'Green');
        const healthFilterStatus = isOnHold ? 'onhold' : (isBehind ? 'behind' : 'ontime');
        const scheduleStatus = isOnHold ? 'On Hold' : (isBehind ? 'Behind' : 'On Time');
        
        const totalEstimatedHours = projectTasks.reduce((sum, t) => sum + (t.estimatedHours || 0), 0);
        const timeSpent = projectTasks.reduce((sum, t) => sum + (t.timeSpent || 0), 0);

        const progress = totalEstimatedHours > 0 ? Math.round((timeSpent / totalEstimatedHours) * 100) : 0;
        
        const milestoneDate = new Date(project.milestoneDate);
        const today = new Date();
        const diffTime = milestoneDate.getTime() - today.getTime();
        const daysToMilestone = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        const issues = projectTasks.filter(t => t.status === TaskStatus.OnHold || t.status === TaskStatus.Blocked).length;

        const manager = membersById[project.managerId];

        return {
            ...project,
            manager,
            scheduleStatus,
            healthStatus,
            healthFilterStatus,
            progress,
            totalEstimatedHours,
            timeSpent,
            daysToMilestone,
            issues
        };
    });
  }, [projects, tasks, membersById]);

  const filteredProjects = useMemo(() => {
    return projectData.filter(p => {
        if (searchQuery && 
            !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !p.code.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !(p.manager && p.manager.name.toLowerCase().includes(searchQuery.toLowerCase()))) {
            return false;
        }
        if (healthFilter !== 'all' && p.healthFilterStatus !== healthFilter) {
            return false;
        }
        if (phaseFilter !== 'all' && p.phase !== phaseFilter) {
            return false;
        }
        return true;
    });
  }, [projectData, searchQuery, healthFilter, phaseFilter]);
  
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'ontime', label: 'Green' },
    { value: 'onhold', label: 'Yellow' },
    { value: 'behind', label: 'Red' },
  ];

  const phaseOptions = useMemo(() => {
      return [
          { value: 'all', label: 'All Phases' },
          ...allPhases.map(phase => ({ value: phase, label: phase }))
      ];
  }, [allPhases]);

  return (
    <div className="animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary">Project Tracking</h1>
                <p className="mt-1 text-light-text-secondary dark:text-dark-text-secondary">Manage and monitor all project activities</p>
            </div>
            {canManageProjects && (
                <Button onClick={onAddProject} variant="primary" className="bg-[#1D4ED8] hover:bg-[#1D4ED8]/90 focus:ring-[#1D4ED8]">
                    <Icon name="plus" className="h-5 w-5 mr-2" />
                    New Project
                </Button>
            )}
        </div>

        <Card className="p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                    <Icon name="search" className="pointer-events-none absolute inset-y-0 left-3 flex items-center h-full w-5 text-gray-400 dark:text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full bg-light-card dark:bg-dark-input border border-light-border dark:border-dark-border rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-brand-primary focus:border-brand-primary text-light-text-primary dark:text-dark-text-primary"
                    />
                </div>
                <Dropdown
                    options={statusOptions}
                    value={healthFilter}
                    onChange={setHealthFilter}
                    placeholder="Filter by status"
                    showPlaceholderOnAll
                />
                <Dropdown
                    options={phaseOptions}
                    value={phaseFilter}
                    onChange={setPhaseFilter}
                    placeholder="Filter by phase"
                    renderOption={(option, isSelected) => (
                        <div className="flex items-center gap-2">
                            {isSelected ? (
                                <Icon name="check" className="h-4 w-4 text-brand-primary" />
                            ) : (
                                <div className="w-4 h-4" />
                            )}
                            <span className={isSelected ? 'font-semibold' : ''}>{option.label}</span>
                        </div>
                    )}
                />
                <Button variant="secondary" className="dark:!bg-dark-input dark:border-dark-border">
                    <Icon name="filter" className="h-4 w-4 mr-2" />
                    More Filters
                </Button>
            </div>
        </Card>

      <Card>
        <div className="px-6 pt-6">
            <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">All Projects</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-light-border dark:border-dark-border">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[20%]">Project</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[10%]">Manager</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Phase</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[12%]">Progress</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Schedule</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[10%]">Hours</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Days to Milestone</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Issues</th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[10%]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-dark-border">
              {filteredProjects.map(project => (
                <tr key={project.id} className="hover:bg-light-bg/50 dark:hover:bg-dark-bg/50 transition-colors duration-150 align-middle">
                  <td className="px-6 py-4">
                      <div className="font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer" onClick={() => onSelectProject(project.id)}>{project.name}</div>
                      <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{project.code} &bull; {project.department}</div>
                  </td>
                  <td className="px-6 py-4">
                    {project.manager && (
                        <div className="flex items-center gap-2 text-sm">
                            <Icon name="user" className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary"/>
                            <span className="font-medium text-light-text-primary dark:text-dark-text-primary">{project.manager.name}</span>
                        </div>
                    )}
                  </td>
                  <td className="px-6 py-4"><HealthStatusIndicator status={project.healthStatus} /></td>
                  <td className="px-6 py-4 text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{project.phase}</td>
                  <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-light-border dark:bg-dark-input rounded-full h-2">
                            <div className="bg-[#1D4ED8] h-2 rounded-full" style={{width: `${project.progress}%`}}></div>
                        </div>
                        <span className="text-sm font-medium w-9 text-right text-light-text-primary dark:text-dark-text-primary">{project.progress}%</span>
                      </div>
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold ${project.scheduleStatus === 'Behind' ? 'text-red-600' : project.scheduleStatus === 'On Time' ? 'text-green-600' : 'text-yellow-600 dark:text-yellow-400'}`}>{project.scheduleStatus}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{project.timeSpent.toFixed(0)}h / {project.totalEstimatedHours.toFixed(0)}h</div>
                    <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{(project.totalEstimatedHours - project.timeSpent).toFixed(0)}h remaining</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                        <Icon name="timer" className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span>{project.daysToMilestone} days</span>
                    </div>
                  </td>
                   <td className="px-6 py-4">
                        <span className="font-bold text-sm text-light-text-primary dark:text-dark-text-primary">{project.issues}</span>
                        <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary"> open</span>
                   </td>
                  <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                          <button onClick={() => onSelectProject(project.id)} className="px-3 py-1 text-sm font-medium bg-light-bg dark:bg-dark-input border border-light-border dark:border-dark-border/50 rounded-md hover:bg-light-border dark:hover:bg-dark-border text-light-text-primary dark:text-dark-text-secondary dark:opacity-40 dark:hover:opacity-100 transition-opacity">View</button>
                          <button className="px-3 py-1 text-sm font-medium bg-light-bg dark:bg-dark-input border border-light-border dark:border-dark-border/50 rounded-md hover:bg-light-border dark:hover:bg-dark-border text-light-text-primary dark:text-dark-text-secondary dark:opacity-40 dark:hover:opacity-100 transition-opacity">Edit</button>
                      </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
           {filteredProjects.length === 0 && (
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-center py-10 px-6">No projects match the current filters.</p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ProjectsView;