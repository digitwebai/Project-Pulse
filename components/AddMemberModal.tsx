
import React, { useState, useEffect } from 'react';
import { Role } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMember: (name: string, role: Role, password: string) => void;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpen, onClose, onAddMember }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>(Role.Staff);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setRole(Role.Staff);
      setPassword('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Member name cannot be empty.');
      return;
    }
    if (!password.trim()) {
      setError('Password cannot be empty.');
      return;
    }
    onAddMember(name.trim(), role, password);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Team Member">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="memberName" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
            Member Name
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="memberName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
              placeholder="e.g., Jane Doe"
              autoFocus
            />
          </div>
        </div>

        <div>
            <label htmlFor="memberRole" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Role</label>
            <select 
                id="memberRole" 
                value={role} 
                onChange={(e) => setRole(e.target.value as Role)} 
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md"
            >
                {Object.values(Role).map(r => <option key={r} value={r}>{r}</option>)}
            </select>
        </div>

        <div>
          <label htmlFor="memberPassword" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
            Password
          </label>
          <div className="mt-1">
            <input
              type="password"
              id="memberPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 block w-full rounded-md bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2"
              placeholder="Enter temporary password"
            />
          </div>
        </div>


        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add Member
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddMemberModal;