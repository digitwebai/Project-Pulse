
import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (name: string, allocatedHours: number, department: string) => void;
}

const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onAddProject }) => {
  const [name, setName] = useState('');
  const [allocatedHours, setAllocatedHours] = useState('');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setAllocatedHours('');
      setDepartment('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hours = parseInt(allocatedHours, 10);
    if (!name.trim()) {
      setError('Project name cannot be empty.');
      return;
    }
    if (!department.trim()) {
        setError('Department cannot be empty.');
        return;
    }
    if (isNaN(hours) || hours <= 0) {
        setError('Please enter a valid, positive number for allocated hours.');
        return;
    }
    onAddProject(name.trim(), hours, department.trim());
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Project">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
            Project Name
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="projectName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
              placeholder="e.g., Quantum Leap Initiative"
              autoFocus
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="allocatedHours" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                    Allocated Hours
                </label>
                <div className="mt-1">
                <input
                    type="number"
                    id="allocatedHours"
                    value={allocatedHours}
                    onChange={(e) => setAllocatedHours(e.target.value)}
                    className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
                    placeholder="e.g., 500"
                    min="1"
                />
                </div>
            </div>
            <div>
                <label htmlFor="department" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                    Department
                </label>
                <div className="mt-1">
                <input
                    type="text"
                    id="department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
                    placeholder="e.g., Engineering"
                />
                </div>
            </div>
        </div>


        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add Project
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddProjectModal;
