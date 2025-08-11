

import React, { useState, useMemo, useEffect } from 'react';
import { Project, Task, TeamMember, TaskStatus, ProjectStatus, Role, StoreFile, ExecutiveSummary, SystemConfiguration, ProjectPhase, Department, RiskLevelSetting, TaskPriority, Severity, Notification } from './types';
import Header from './components/Header';
import AddMemberModal from './components/AddMemberModal';
import AddProjectModal from './components/AddProjectModal';
import ProjectsView from './components/ProjectsView';
import * as api from './services/api';
import { Icon } from './components/ui/Icon';
import Sidebar from './components/Sidebar';
import LoginView from './components/LoginView';
import CompleteTaskModal from './components/CompleteTaskModal';
import UpdateStatusReasonModal from './components/UpdateStatusReasonModal';
import FileViewerModal from './components/FileViewerModal';
import ProjectDetailView from './components/ProjectDetailView';
import ExecutiveDashboard from './components/ExecutiveDashboard';
import RisksAndIssuesView from './components/RisksAndIssuesView';
import SettingsView from './components/SettingsView';
import AddRiskIssueModal from './components/AddRiskIssueModal';

const isAdmin = (role: Role) => [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader].includes(role);

const speak = (text: string) => {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    }
};

const App: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // Settings State
  const [systemConfiguration, setSystemConfiguration] = useState<SystemConfiguration | null>(null);
  const [projectPhases, setProjectPhases] = useState<ProjectPhase[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [riskLevels, setRiskLevels] = useState<RiskLevelSetting[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<TeamMember | null>(null);
  const [theme, setTheme] = useState('light');

  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isAddRiskIssueModalOpen, setIsAddRiskIssueModalOpen] = useState(false);
  const [editingRiskIssue, setEditingRiskIssue] = useState<Task | null>(null);
  const [isUpdateStatusModalOpen, setIsUpdateStatusModalOpen] = useState(false);
  const [taskForStatusUpdate, setTaskForStatusUpdate] = useState<Task | null>(null);
  const [targetStatus, setTargetStatus] = useState<TaskStatus | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [staffFilterId, setStaffFilterId] = useState('all');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [completingTask, setCompletingTask] = useState<Task | null>(null);
  const [viewingFile, setViewingFile] = useState<StoreFile | null>(null);
  const [viewingProjectId, setViewingProjectId] = useState<string | null>(null);
  const [isNotificationsPanelOpen, setIsNotificationsPanelOpen] = useState(false);


  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const [
            membersData, 
            projectsData, 
            tasksData, 
            configData,
            phasesData,
            deptsData,
            riskLevelsData
        ] = await Promise.all([
          api.getTeamMembers(),
          api.getProjects(),
          api.getTasks(),
          api.getSystemConfiguration(),
          api.getProjectPhases(),
          api.getDepartments(),
          api.getRiskLevels(),
        ]);
        setTeamMembers(membersData);
        setProjects(projectsData);
        setTasks(tasksData);
        setSystemConfiguration(configData);
        setProjectPhases(phasesData);
        setDepartments(deptsData);
        setRiskLevels(riskLevelsData);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(`Failed to load dashboard data. Please try again later. (${message})`);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

    const executiveSummary = useMemo((): ExecutiveSummary | null => {
        if (isLoading) {
            return null;
        }

        const projectsWithOpenIssues = new Set<string>();
        tasks.forEach(task => {
            if (task.type === 'issue' && task.status !== TaskStatus.Completed && task.status !== TaskStatus.Mitigated) {
                projectsWithOpenIssues.add(task.projectId);
            }
        });
        
        const totalProjects = projects.length;
        const totalAllocatedHours = projects
            .filter(p => !projectsWithOpenIssues.has(p.id))
            .reduce((sum, p) => sum + p.allocatedHours, 0);

        const openIssues = tasks.filter(t => t.type === 'issue' && t.status !== TaskStatus.Completed && t.status !== TaskStatus.Mitigated).length;
        const totalMembers = teamMembers.length;
        
        const ragDistribution = { green: 0, yellow: 0, red: 0 };
        projects.forEach(project => {
            const projectTasks = tasks.filter(t => t.projectId === project.id);
            const isBehind = projectTasks.some(t => new Date(t.deadline) < new Date() && t.status !== TaskStatus.Completed);
            const isOnHold = project.status === ProjectStatus.OnHold;
            
            if (isOnHold) {
                ragDistribution.yellow++;
            } else if (isBehind) {
                ragDistribution.red++;
            } else {
                ragDistribution.green++;
            }
        });

        const keyTrends = {
            onTimeDeliveryPercent: 85,
            hoursUtilizationPercent: 78,
            issueResolutionTimeDays: 4.2,
        };

        return {
            totalProjects: { value: totalProjects, changeText: "from live data" },
            totalAllocatedHours: { value: totalAllocatedHours, changeText: "active projects" },
            openIssues: { value: openIssues, changeText: "from live data" },
            teamMembers: { value: totalMembers, changeText: "from live data" },
            ragDistribution,
            keyTrends,
        };
    }, [projects, tasks, teamMembers, isLoading]);

  const handleLogin = async (username: string, password: string):Promise<void> => {
    try {
        const user = await api.authenticateUser(username, password);
        setCurrentUser(user);
        setActiveTab('dashboard');
    } catch(err) {
        // rethrow to be caught by login form
        throw err;
    }
  };

  const handleLogout = () => {
      setCurrentUser(null);
  };
    
    const addNotification = (message: string, recipientId: string, link?: string) => {
        const newNotification: Notification = {
          id: `notif-${Date.now()}-${Math.random()}`,
          recipientId,
          message,
          link,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        setNotifications(prev => [newNotification, ...prev]);

        // If the notification is for the current user, speak it.
        if (currentUser && recipientId === currentUser.id) {
            speak(`New notification: ${message}`);
        }
    };

  const updateTask = async (taskId: string, updates: Partial<Omit<Task, 'id'>>) => {
    try {
        const oldTask = tasks.find(t => t.id === taskId);
        if (!oldTask) {
            console.error("Task not found for update.");
            return;
        }

        const updatedTask = await api.updateTask(taskId, updates);
        
        // NOTIFICATION LOGIC
        if (
            (updates.status === TaskStatus.Completed || updates.status === TaskStatus.Mitigated) &&
            oldTask.status !== TaskStatus.Completed && oldTask.status !== TaskStatus.Mitigated &&
            (oldTask.type === 'issue')
        ) {
            const project = projectsById[oldTask.projectId];
            if (project && project.managerId) {
                const manager = membersById[project.managerId];
                if (manager) {
                    addNotification(
                        `Issue "${updatedTask.title}" in project "${project.name}" has been resolved.`,
                        manager.id,
                        `project:${project.id}`
                    );
                }
            }
        }
        
        if (updates.assigneeId && updates.assigneeId !== oldTask.assigneeId) {
            const assignee = membersById[updates.assigneeId as string];
            const project = projectsById[updatedTask.projectId];
            if (assignee && project) {
                addNotification(
                    `You have been assigned a ${updatedTask.type || 'task'}: "${updatedTask.title}" in project "${project.name}".`,
                    assignee.id,
                    `project:${project.id}`
                );
            }
        }

        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === taskId ? updatedTask : task
          )
        );
    } catch (err) {
        console.error("Failed to update task:", err);
    }
  };

  const handleRequestCompletion = (task: Task) => {
    setCompletingTask(task);
  };

  const handleCompleteTask = async (timeSpent: number, timeSaved: number, completionReference: string) => {
    if (!completingTask) return;
    await updateTask(completingTask.id, {
      status: TaskStatus.Completed,
      timeSpent,
      timeSaved,
      completedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      completionReference,
      statusReason: '', // Clear reason on completion
    });
    setCompletingTask(null);
  };

  const handleRequestStatusUpdate = (task: Task, newStatus: TaskStatus) => {
    setTaskForStatusUpdate(task);
    setTargetStatus(newStatus);
    setIsUpdateStatusModalOpen(true);
  };

  const handleCloseUpdateStatusModal = () => {
      setIsUpdateStatusModalOpen(false);
      setTaskForStatusUpdate(null);
      setTargetStatus(null);
  };

  const handleUpdateStatusWithReason = async (reason: string) => {
      if (!taskForStatusUpdate || !targetStatus) return;
      
      await updateTask(taskForStatusUpdate.id, {
          status: targetStatus,
          statusReason: reason,
          lastUpdated: new Date().toISOString(),
      });
      
      handleCloseUpdateStatusModal();
  };
  
  const deleteTask = async (taskId: string) => {
    try {
        await api.deleteTask(taskId);
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (err) {
        console.error("Failed to delete task:", err);
    }
  };

  const addMember = async (name: string, role: Role, password: string) => {
    const newMember = await api.addMember(name, role, password);
    setTeamMembers(prev => [...prev, newMember]);
    setIsAddMemberModalOpen(false);
  };

  const deleteMember = async (memberId: string) => {
    try {
      await api.deleteMember(memberId);
      setTeamMembers(prev => prev.filter(m => m.id !== memberId));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      alert(`Delete Failed: ${message}`);
    }
  };

  const updateMemberRole = async (memberId: string, role: Role) => {
    try {
      const updatedMember = await api.updateMemberRole(memberId, role);
      setTeamMembers(prev => prev.map(m => (m.id === memberId ? updatedMember : m)));
      if (currentUser?.id === memberId) {
        setCurrentUser(updatedMember);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      alert(`Role Change Failed: ${message}`);
      throw err;
    }
  };

  const addProject = async (name: string, allocatedHours: number, department: string) => {
    const newProject = await api.addProject(name, allocatedHours, department);
    setProjects(prev => [...prev, newProject]);

    if (newProject.managerId) {
        const manager = membersById[newProject.managerId];
        if (manager && manager.id !== currentUser?.id) {
            addNotification(
                `${currentUser?.name} created "${newProject.name}" and assigned you as manager.`,
                manager.id,
                `project:${newProject.id}`
            );
        }
    }

    setIsAddProjectModalOpen(false);
  };
  
  const handleOpenAddRiskIssueModal = () => {
    setEditingRiskIssue(null);
    setIsAddRiskIssueModalOpen(true);
  };

  const handleOpenEditRiskIssueModal = (task: Task) => {
    setEditingRiskIssue(task);
    setIsAddRiskIssueModalOpen(true);
  };

  const handleCloseRiskIssueModal = () => {
    setIsAddRiskIssueModalOpen(false);
    setEditingRiskIssue(null);
  };

  const handleSaveRiskIssue = async (data: {
    title: string;
    description: string;
    type: 'risk' | 'issue';
    projectId: string;
    priority: TaskPriority;
    severity: Severity;
    deadline: string;
    assigneeId: string | null;
  }) => {
    try {
      if (editingRiskIssue) {
        await updateTask(editingRiskIssue.id, data);
      } else {
        const newTask: Omit<Task, 'id'> = {
            ...data,
            status: TaskStatus.NotStarted,
            difficulty: 5, // default difficulty
            endUserId: null,
            lastUpdated: new Date().toISOString(),
        };
        const addedTask = await api.addTask(newTask);
        setTasks(prev => [...prev, addedTask]);
        
        const project = projectsById[addedTask.projectId];
        if (project) {
            // Notify assignee
            if (addedTask.assigneeId) {
                const assignee = membersById[addedTask.assigneeId];
                if (assignee && assignee.id !== currentUser?.id) {
                    addNotification(
                        `You've been assigned a new ${addedTask.type}: "${addedTask.title}" in project "${project.name}".`,
                        assignee.id,
                        `project:${project.id}`
                    );
                }
            }
            // Notify project manager
            if (project.managerId && project.managerId !== addedTask.assigneeId && project.managerId !== currentUser?.id) {
                const manager = membersById[project.managerId];
                if (manager) {
                    addNotification(
                        `A new ${addedTask.type} "${addedTask.title}" was created in your project "${project.name}".`,
                        manager.id,
                        `project:${project.id}`
                    );
                }
            }
        }
      }
      handleCloseRiskIssueModal();
    } catch (err) {
        console.error("Failed to save risk/issue:", err);
    }
  };

  const handleUpdateProject = async (projectId: string, updates: Partial<Omit<Project, 'id'>>) => {
    try {
      const updatedProject = await api.updateProject(projectId, updates);
      setProjects(prevProjects =>
        prevProjects.map(p => (p.id === projectId ? updatedProject : p))
      );
    } catch (err) {
      console.error("Failed to update project:", err);
    }
  };

  const updateProjectStatus = async (projectId: string, status: ProjectStatus) => {
    const updatedProject = await api.updateProjectStatus(projectId, status);
    setProjects(prev =>
      prev.map(p => (p.id === projectId ? updatedProject : p))
    );
  };

  const deleteProject = async (projectId: string) => {
    await api.deleteProject(projectId);
    setTasks(prevTasks => prevTasks.filter(task => task.projectId !== projectId));
    setProjects(prevProjects => prevProjects.filter(project => project.id !== projectId));
  };

  const handleOpenFile = (file: StoreFile) => {
    setViewingFile(file);
  };

  const handleCloseFileViewer = () => {
    setViewingFile(null);
  };

  const membersById = useMemo(() => {
    return teamMembers.reduce((acc, member) => {
      acc[member.id] = member;
      return acc;
    }, {} as Record<string, TeamMember>);
  }, [teamMembers]);
  
  const projectsById = useMemo(() => {
    return projects.reduce((acc, project) => {
      acc[project.id] = project;
      return acc;
    }, {} as Record<string, Project>);
  }, [projects]);

  const tasksForCurrentUser = useMemo(() => {
    if (currentUser?.role === Role.Staff) {
      return tasks.filter(t => t.assigneeId === currentUser.id);
    }
    return tasks;
  }, [currentUser, tasks]);
  
  const filteredTasks = useMemo(() => {
    if (staffFilterId === 'all') {
      return tasksForCurrentUser;
    }
    if (staffFilterId === 'unassigned') {
      return tasksForCurrentUser.filter(task => !task.assigneeId);
    }
    return tasksForCurrentUser.filter(task => task.assigneeId === staffFilterId);
  }, [tasksForCurrentUser, staffFilterId]);

  const handleSelectProject = (projectId: string) => {
    setViewingProjectId(projectId);
  };

  const handleBackFromProjectView = () => {
    setViewingProjectId(null);
  }

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setViewingProjectId(null);
  };
  
    const userNotifications = useMemo(() => {
        if (!currentUser) return [];
        return notifications.filter(n => n.recipientId === currentUser.id);
    }, [notifications, currentUser]);

    const unreadNotificationCount = useMemo(() => {
        return userNotifications.filter(n => !n.isRead).length;
    }, [userNotifications]);

    const handleNotificationClick = (notification: Notification) => {
        setNotifications(prev => 
            prev.map(n => n.id === notification.id ? { ...n, isRead: true } : n)
        );

        if (notification.link) {
            const [type, id] = notification.link.split(':');
            if (type === 'project' && id) {
                handleSelectProject(id);
            }
        }
        setIsNotificationsPanelOpen(false);
    };

    const handleMarkAllAsRead = () => {
        if (!currentUser) return;
        const currentUserId = currentUser.id;
        setNotifications(prev =>
            prev.map(n => n.recipientId === currentUserId ? { ...n, isRead: true } : n)
        );
    };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex flex-col justify-center items-center">
        <Icon name="logo" className="h-16 w-16 text-brand-primary animate-pulse" />
        <p className="mt-4 text-lg text-light-text-secondary dark:text-dark-text-secondary">Loading Project Pulse...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex flex-col justify-center items-center text-center p-4">
        <Icon name="user-x" className="h-16 w-16 text-red-500" />
        <h2 className="mt-4 text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">Something went wrong</h2>
        <p className="mt-2 text-lg text-light-text-secondary dark:text-dark-text-secondary">{error}</p>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <ExecutiveDashboard
            executiveSummary={executiveSummary}
            projects={projects}
            tasks={filteredTasks}
            teamMembers={teamMembers}
            membersById={membersById}
            projectsById={projectsById}
            onSelectProject={handleSelectProject}
            onUpdateTask={updateTask}
            onCompleteRequest={handleRequestCompletion}
            onRequestStatusUpdate={handleRequestStatusUpdate}
            onDeleteTask={deleteTask}
            currentUser={currentUser}
            onOpenFile={handleOpenFile}
          />
        );
      case 'risks-issues':
        return (
          <RisksAndIssuesView
            tasks={tasks}
            projectsById={projectsById}
            membersById={membersById}
            currentUser={currentUser}
            onAddRiskIssue={handleOpenAddRiskIssueModal}
            onEditRiskIssue={handleOpenEditRiskIssueModal}
            onSelectProject={handleSelectProject}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            projects={projects}
            tasks={tasks}
            membersById={membersById}
            onAddProject={() => setIsAddProjectModalOpen(true)}
            onUpdateProjectStatus={updateProjectStatus}
            onDeleteProject={deleteProject}
            onSelectProject={handleSelectProject}
            currentUser={currentUser}
          />
        );
      case 'settings':
          return (
              <SettingsView
                systemConfiguration={systemConfiguration}
                projectPhases={projectPhases}
                departments={departments}
                riskLevels={riskLevels}
              />
          );
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (viewingProjectId) {
        return (
            <ProjectDetailView 
                projectId={viewingProjectId}
                projects={projects}
                tasks={tasks}
                membersById={membersById}
                onBack={handleBackFromProjectView}
                onUpdateProjectStatus={updateProjectStatus}
                onUpdateProject={handleUpdateProject}
            />
        );
    }
    return renderActiveView();
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg font-sans">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(prev => !prev)}
        currentUser={currentUser}
      />
      <div className={`transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'pl-20' : 'pl-64'}`}>
        <Header 
          currentUser={currentUser}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
          notifications={userNotifications}
          unreadNotificationCount={unreadNotificationCount}
          onNotificationClick={handleNotificationClick}
          onMarkAllAsRead={handleMarkAllAsRead}
          isNotificationsPanelOpen={isNotificationsPanelOpen}
          onToggleNotificationsPanel={() => setIsNotificationsPanelOpen(prev => !prev)}
        />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mt-6 animate-fade-in">
            {renderContent()}
          </div>
        </main>
      </div>

      <AddMemberModal
        isOpen={isAddMemberModalOpen}
        onClose={() => setIsAddMemberModalOpen(false)}
        onAddMember={addMember}
      />
      <AddProjectModal 
        isOpen={isAddProjectModalOpen}
        onClose={() => setIsAddProjectModalOpen(false)}
        onAddProject={addProject}
      />
      <AddRiskIssueModal
        isOpen={isAddRiskIssueModalOpen}
        onClose={handleCloseRiskIssueModal}
        onSave={handleSaveRiskIssue}
        projects={projects}
        teamMembers={teamMembers}
        editingItem={editingRiskIssue}
      />
       <CompleteTaskModal
        isOpen={!!completingTask}
        onClose={() => setCompletingTask(null)}
        task={completingTask}
        onComplete={handleCompleteTask}
      />
      <UpdateStatusReasonModal
        isOpen={isUpdateStatusModalOpen}
        onClose={handleCloseUpdateStatusModal}
        onSubmit={handleUpdateStatusWithReason}
        task={taskForStatusUpdate}
        newStatus={targetStatus}
      />
      <FileViewerModal
        isOpen={!!viewingFile}
        onClose={handleCloseFileViewer}
        file={viewingFile}
      />
    </div>
  );
};

export default App;