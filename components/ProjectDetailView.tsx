



import React, { useMemo, useState } from 'react';
import { Project, Task, TeamMember, ProjectStatus, TaskStatus } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { Icon } from './ui/Icon';
import { RiskLevelIndicator, SeverityIndicator } from './TaskIndicators';

interface ProjectDetailViewProps {
    projectId: string;
    onBack: () => void;
    projects: Project[];
    tasks: Task[];
    membersById: Record<string, TeamMember>;
    onUpdateProjectStatus: (projectId: string, status: ProjectStatus) => void;
    onUpdateProject: (projectId:string, updates: Partial<Omit<Project, 'id'>>) => void;
}

const HealthStatusIndicator: React.FC<{ isBehind: boolean }> = ({ isBehind }) => {
    const status = isBehind ? 'Red' : 'Green';
    const styles = {
        Red: { bg: 'bg-red-100 dark:bg-red-900/50', text: 'text-red-600 dark:text-red-400' },
        Green: { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-600 dark:text-green-400' },
    };
    return (
        <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-semibold rounded ${styles[status].bg} ${styles[status].text}`}>
            <span className={`h-2 w-2 rounded-full ${status === 'Red' ? 'bg-red-500' : 'bg-green-500'}`}></span>
            {status}
        </span>
    );
};

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ projectId, onBack, projects, tasks, membersById, onUpdateProject }) => {
    const project = useMemo(() => projects.find(p => p.id === projectId), [projectId, projects]);
    const projectTasks = useMemo(() => tasks.filter(t => t.projectId === projectId), [projectId, tasks]);
    
    const stats = useMemo(() => {
        if (!project) return null;
        const totalUsedHours = projectTasks.reduce((sum, t) => sum + (t.timeSpent || 0), 0);
        const progress = project.allocatedHours > 0 ? Math.round((totalUsedHours / project.allocatedHours) * 100) : 0;
        const utilization = (project.allocatedHours + project.additionalHours) > 0 ? Math.round((totalUsedHours / (project.allocatedHours + project.additionalHours)) * 100) : 0;
        const openIssues = projectTasks.filter(t => t.type === 'issue' && t.status !== TaskStatus.Completed).length;
        const criticalIssues = projectTasks.filter(t => t.type === 'issue' && t.severity === 'Critical' && t.status !== TaskStatus.Completed).length;
        const isBehind = projectTasks.some(t => new Date(t.deadline) < new Date() && t.status !== TaskStatus.Completed);
        
        return { totalUsedHours, progress, utilization, openIssues, criticalIssues, isBehind };
    }, [project, projectTasks]);
    
    const activeIssues = useMemo(() => projectTasks.filter(t => t.type === 'issue'), [projectTasks]);
    const projectRisks = useMemo(() => projectTasks.filter(t => t.type === 'risk'), [projectTasks]);

    const handleSaveOverageReason = (reason: string) => {
        if (!project) return;
        onUpdateProject(project.id, { overageReason: reason });
    };

    if (!project || !stats) {
        return (
            <div className="text-center py-20">
                <p className="text-light-text-secondary dark:text-dark-text-secondary">Project not found.</p>
                <Button onClick={onBack} variant="secondary" className="mt-4">Back to Projects</Button>
            </div>
        );
    }
    
    const manager = membersById[project.managerId];
    const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' });

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary hover:text-brand-primary dark:hover:text-brand-primary transition-colors">
                        <Icon name="arrow-left" className="h-5 w-5" />
                        Back to Projects
                    </button>
                    <div className="flex items-center gap-3 mt-2">
                        <h1 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary">{project.name}</h1>
                        <HealthStatusIndicator isBehind={stats.isBehind} />
                    </div>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">{project.code} &bull; {project.department}</p>
                </div>
                <Button variant="primary" className="bg-[#1D4ED8] hover:bg-[#1D4ED8]/90 focus:ring-[#1D4ED8]">
                    <Icon name="edit" className="h-4 w-4 mr-2" />
                    Edit Project
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-2 p-5">
                    <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary flex justify-between">Progress <Icon name="info" className="h-4 w-4" /></h3>
                    <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mt-2">{stats.progress}%</p>
                    <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2 mt-3">
                        <div className="bg-[#1D4ED8] h-2 rounded-full" style={{width: `${stats.progress}%`}}></div>
                    </div>
                </Card>
                <Card className="p-5">
                    <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary flex justify-between">Used Hours <Icon name="info" className="h-4 w-4" /></h3>
                    <p className={`text-3xl font-bold mt-2 ${stats.totalUsedHours > project.allocatedHours ? 'text-red-500 dark:text-red-400' : 'text-light-text-primary dark:text-dark-text-primary'}`}>{stats.totalUsedHours.toFixed(0)}h</p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">of {project.allocatedHours}h allocated</p>
                </Card>
                <Card className="p-5">
                    <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary flex justify-between">Additional Hours <Icon name="info" className="h-4 w-4" /></h3>
                    <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mt-2">{project.additionalHours}h</p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">beyond allocated hours</p>
                </Card>
                <Card className="p-5">
                    <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary flex justify-between">Hours Utilization <Icon name="info" className="h-4 w-4" /></h3>
                    <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mt-2">{stats.utilization}%</p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">{stats.totalUsedHours.toFixed(0)}h / {project.allocatedHours + project.additionalHours}h</p>
                </Card>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {stats.totalUsedHours > project.allocatedHours && (
                        <BudgetOverageCard
                            project={project}
                            hoursOver={stats.totalUsedHours - project.allocatedHours}
                            onSaveReason={handleSaveOverageReason}
                        />
                    )}

                    <Card className="p-5">
                        <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary flex justify-between">Open Issues <Icon name="alert-triangle" className="h-4 w-4 text-orange-500" /></h3>
                        <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mt-2">{stats.openIssues}</p>
                        <p className="text-xs text-red-500 mt-1">{stats.criticalIssues} critical</p>
                    </Card>

                    {/* Project Information */}
                    <Card className="p-6">
                        <h3 className="font-semibold text-lg text-light-text-primary dark:text-dark-text-primary mb-4">Project Information</h3>
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Description</h4>
                                <p className="text-sm text-light-text-primary dark:text-dark-text-primary mt-1">{project.description}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-2 border-t border-light-border dark:border-dark-border">
                                <InfoPair label="Project Manager" value={manager ? manager.name : 'N/A'} />
                                <InfoPair label="Current Phase" value={<span className="text-sm font-semibold bg-light-bg dark:bg-dark-bg px-2 py-1 rounded">{project.phase}</span>} />
                                <InfoPair label="Risk Level" value={<RiskLevelIndicator level={project.riskLevel} />} />
                                <InfoPair label="Next Milestone" value={`${new Date(project.milestoneDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})} (${Math.ceil((new Date(project.milestoneDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days)`} />
                                <InfoPair label="Start Date" value={formatDate(project.startDate)} />
                                <InfoPair label="Target End" value={formatDate(project.targetEndDate)} />
                                <InfoPair label="Last Update" value={formatDate(project.lastUpdate)} />
                            </div>
                            <div className="pt-4 border-t border-light-border dark:border-dark-border">
                                <h4 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Latest Comments</h4>
                                <p className="text-sm text-light-text-primary dark:text-dark-text-primary mt-1 italic">"{project.latestComments}"</p>
                            </div>
                        </div>
                    </Card>
                    
                    {/* Issues & Risks */}
                    <Card className="p-6">
                        <h3 className="font-semibold text-lg text-light-text-primary dark:text-dark-text-primary mb-4">Issues & Risks</h3>
                        <div className="space-y-6">
                            <IssueRiskTable title="Active Issues" items={activeIssues} />
                            <IssueRiskTable title="Project Risks" items={projectRisks} />
                        </div>
                    </Card>
                </div>
                
                <div className="lg:col-span-1 space-y-6">
                    {/* Team Members */}
                    <Card className="p-6">
                        <h3 className="font-semibold text-lg text-light-text-primary dark:text-dark-text-primary mb-4">Team Members</h3>
                        <div className="space-y-4">
                            {project.team.map(teamEntry => {
                                const member = membersById[teamEntry.memberId];
                                if (!member) return null;
                                return (
                                    <div key={member.id}>
                                        <div className="flex justify-between items-center mb-1">
                                            <div>
                                                <p className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary">{member.name}</p>
                                                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{teamEntry.projectRole}</p>
                                            </div>
                                            <span className="text-sm font-mono bg-light-bg dark:bg-dark-bg px-2 py-0.5 rounded">{teamEntry.allocation}%</span>
                                        </div>
                                        <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-1.5">
                                            <div className="bg-blue-500 h-1.5 rounded-full" style={{width: `${teamEntry.allocation}%`}}></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </Card>

                    {/* Hours Summary */}
                    <Card className="p-6">
                         <h3 className="font-semibold text-lg text-light-text-primary dark:text-dark-text-primary mb-4">Hours Summary</h3>
                         <div className="space-y-3">
                            <HoursSummaryRow label="Allocated Hours" value={`${project.allocatedHours}h / ${project.allocatedHours + project.additionalHours}h`} progress={(project.allocatedHours / (project.allocatedHours + project.additionalHours)) * 100} />
                            <HoursSummaryRow label="Additional Hours" value={`${project.additionalHours}h`} />
                            <div className="pt-3 border-t border-light-border dark:border-dark-border flex justify-between items-center">
                                <span className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary">Total Hours Used</span>
                                <span className="text-sm font-bold text-light-text-primary dark:text-dark-text-primary">{stats.totalUsedHours.toFixed(0)}h</span>
                            </div>
                         </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const InfoPair: React.FC<{label: string, value: React.ReactNode}> = ({ label, value }) => (
    <div>
        <h4 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">{label}</h4>
        <div className="text-sm text-light-text-primary dark:text-dark-text-primary mt-1">{value}</div>
    </div>
);

const IssueRiskTable: React.FC<{title: string, items: Task[]}> = ({ title, items }) => (
    <div>
        <h4 className="font-semibold text-md text-light-text-primary dark:text-dark-text-primary mb-3">{title}</h4>
        {items.length > 0 ? (
            <div className="overflow-x-auto border border-light-border dark:border-dark-border rounded-lg">
                <table className="min-w-full text-sm">
                    <thead className="bg-light-bg dark:bg-dark-bg/50">
                        <tr>
                            <th className="px-4 py-2 text-left font-semibold">ID</th>
                            <th className="px-4 py-2 text-left font-semibold">Severity</th>
                            <th className="px-4 py-2 text-left font-semibold">Description</th>
                            <th className="px-4 py-2 text-left font-semibold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-light-border dark:divide-dark-border">
                        {items.map(item => (
                            <tr key={item.id}>
                                <td className="px-4 py-2 font-mono text-xs">{item.id.toUpperCase()}</td>
                                <td className="px-4 py-2">{item.severity && <SeverityIndicator severity={item.severity}/>}</td>
                                <td className="px-4 py-2">{item.title}</td>
                                <td className="px-4 py-2 text-light-text-secondary dark:text-dark-text-secondary">{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        ) : (
            <p className="text-sm text-center py-4 bg-light-bg dark:bg-dark-bg rounded-md text-light-text-secondary dark:text-dark-text-secondary">No {title.toLowerCase()} found.</p>
        )}
    </div>
);

const HoursSummaryRow: React.FC<{ label: string, value: string, progress?: number }> = ({ label, value, progress }) => (
    <div>
        <div className="flex justify-between text-sm mb-1">
            <span className="text-light-text-secondary dark:text-dark-text-secondary">{label}</span>
            <span className="font-medium text-light-text-primary dark:text-dark-text-primary">{value}</span>
        </div>
        {progress !== undefined && (
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-1.5">
                <div className="bg-blue-500 h-1.5 rounded-full" style={{width: `${progress}%`}}></div>
            </div>
        )}
    </div>
);

const BudgetOverageCard: React.FC<{
    project: Project;
    hoursOver: number;
    onSaveReason: (reason: string) => void;
}> = ({ project, hoursOver, onSaveReason }) => {
    const [isEditing, setIsEditing] = useState(!project.overageReason);
    const [reason, setReason] = useState(project.overageReason || '');
    const [error, setError] = useState('');

    const handleSave = () => {
        if (!reason.trim()) {
            setError('A reason must be provided for budget overage.');
            return;
        }
        setError('');
        onSaveReason(reason);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setReason(project.overageReason || '');
        setIsEditing(false);
        setError('');
    };

    return (
        <Card className="p-6 border border-red-500/50 bg-red-500/5 dark:bg-red-900/10">
            <h3 className="font-semibold text-lg text-red-600 dark:text-red-400 mb-2 flex items-center gap-2">
                <Icon name="alert-triangle" className="h-5 w-5" />
                Budget Overage
            </h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                This project has exceeded its allocated hours by <strong>{hoursOver.toFixed(1)} hours</strong>.
            </p>

            {isEditing ? (
                <div className="space-y-3">
                    <label htmlFor="overageReason" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                        Reason for Exceeding Hours
                    </label>
                    <textarea
                        id="overageReason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        rows={3}
                        className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
                        placeholder="e.g., Unforeseen technical challenges, scope expansion..."
                    />
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <div className="flex justify-end gap-2 mt-2">
                        <Button onClick={handleCancel} variant="secondary" className="px-3 py-1 text-sm">Cancel</Button>
                        <Button onClick={handleSave} variant="primary" className="px-3 py-1 text-sm">Save Reason</Button>
                    </div>
                </div>
            ) : (
                <div>
                    <h4 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Recorded Reason</h4>
                    <p className="text-sm text-light-text-primary dark:text-dark-text-primary mt-1 italic">"{project.overageReason}"</p>
                    <div className="text-right mt-3">
                        <Button onClick={() => setIsEditing(true)} variant="secondary" className="px-3 py-1 text-sm">
                            <Icon name="edit" className="h-4 w-4 mr-2" />
                            Edit Reason
                        </Button>
                    </div>
                </div>
            )}
        </Card>
    );
};

export default ProjectDetailView;