import React, { useState, useEffect } from 'react';
import { Role, TaskPriority, TaskStatus, Severity, TeamMember, Project, ProjectStatus, Task } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface AddRiskIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    type: 'risk' | 'issue';
    projectId: string;
    priority: TaskPriority;
    severity: Severity;
    deadline: string;
    assigneeId: string | null;
  }) => void;
  projects: Project[];
  teamMembers: TeamMember[];
  editingItem: Task | null;
}

const AddRiskIssueModal: React.FC<AddRiskIssueModalProps> = ({ isOpen, onClose, onSave, projects, teamMembers, editingItem }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'risk' | 'issue'>('issue');
  const [projectId, setProjectId] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.Medium);
  const [severity, setSeverity] = useState<Severity>(Severity.Medium);
  const [deadline, setDeadline] = useState('');
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        // Edit mode: populate form
        setTitle(editingItem.title);
        setDescription(editingItem.description || '');
        setType(editingItem.type === 'risk' ? 'risk' : 'issue');
        setProjectId(editingItem.projectId);
        setPriority(editingItem.priority);
        setSeverity(editingItem.severity || Severity.Medium);
        setDeadline(editingItem.deadline.split('T')[0]);
        setAssigneeId(editingItem.assigneeId);
        setError('');
      } else {
        // Add mode: reset form
        setTitle('');
        setDescription('');
        setType('issue');
        const activeProjects = projects.filter(p => p.status !== ProjectStatus.Completed);
        setProjectId(activeProjects.length > 0 ? activeProjects[0].id : '');
        setPriority(TaskPriority.Medium);
        setSeverity(Severity.Medium);
        setDeadline('');
        setAssigneeId(null);
        setError('');
      }
    }
  }, [isOpen, editingItem, projects]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !projectId || !deadline) {
      setError('Title, project, and deadline are required.');
      return;
    }
    onSave({
      title: title.trim(),
      description: description.trim(),
      type,
      projectId,
      priority,
      severity,
      deadline: new Date(deadline).toISOString(),
      assigneeId,
    });
  };
  
  const modalTitle = editingItem 
    ? `Edit ${editingItem.type === 'risk' ? 'Risk' : 'Issue'}` 
    : `Add New ${type === 'risk' ? 'Risk' : 'Issue'}`;
  const buttonText = editingItem ? 'Save Changes' : 'Add';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={modalTitle}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Type</label>
          <div className="mt-2 flex gap-4">
             <div className="flex items-center">
                <input id="issue" name="type" type="radio" value="issue" checked={type === 'issue'} onChange={() => setType('issue')} className="h-4 w-4 text-brand-primary focus:ring-brand-secondary border-gray-300 dark:border-gray-600" />
                <label htmlFor="issue" className="ml-2 block text-sm text-light-text-primary dark:text-dark-text-primary">Issue</label>
             </div>
             <div className="flex items-center">
                <input id="risk" name="type" type="radio" value="risk" checked={type === 'risk'} onChange={() => setType('risk')} className="h-4 w-4 text-brand-primary focus:ring-brand-secondary border-gray-300 dark:border-gray-600" />
                <label htmlFor="risk" className="ml-2 block text-sm text-light-text-primary dark:text-dark-text-primary">Risk</label>
             </div>
          </div>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Title</label>
          <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" required />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Description</label>
          <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="projectId" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Project</label>
                <select id="projectId" value={projectId} onChange={e => setProjectId(e.target.value)} className="mt-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" required>
                    <option value="" disabled>Select a project</option>
                    {projects.filter(p => p.status !== ProjectStatus.Completed).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="deadline" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Deadline</label>
                <input type="date" id="deadline" value={deadline} onChange={e => setDeadline(e.target.value)} className="mt-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" required />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
                <label htmlFor="priority" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Priority</label>
                <select id="priority" value={priority} onChange={e => setPriority(e.target.value as TaskPriority)} className="mt-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                    {Object.values(TaskPriority).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="severity" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Severity</label>
                <select id="severity" value={severity} onChange={e => setSeverity(e.target.value as Severity)} className="mt-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                    {Object.values(Severity).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
             <div>
                <label htmlFor="assigneeId" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Assignee</label>
                <select id="assigneeId" value={assigneeId || ''} onChange={e => setAssigneeId(e.target.value || null)} className="mt-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                    <option value="">Unassigned</option>
                    {teamMembers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
            </div>
        </div>
        
        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {buttonText}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddRiskIssueModal;