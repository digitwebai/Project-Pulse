
import React, { useState, useEffect } from 'react';
import { SystemConfiguration, ProjectPhase, Department, RiskLevelSetting, DropdownItemStatus } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { Icon } from './ui/Icon';

interface SettingsViewProps {
    systemConfiguration: SystemConfiguration | null;
    projectPhases: ProjectPhase[];
    departments: Department[];
    riskLevels: RiskLevelSetting[];
    // TODO: Add handlers for updates
}

const StatusBadge: React.FC<{ status: DropdownItemStatus }> = ({ status }) => {
  const isActive = status === 'Active';
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isActive ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
      {status}
    </span>
  );
};

const FormField: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">{label}</label>
    {children}
  </div>
);

const SettingsView: React.FC<SettingsViewProps> = ({
  systemConfiguration: initialConfig,
  projectPhases,
  departments,
  riskLevels,
}) => {
    const [config, setConfig] = useState(initialConfig);

    useEffect(() => {
        setConfig(initialConfig);
    }, [initialConfig]);

    if (!config) {
        return <div>Loading settings...</div>;
    }

    const handleConfigChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setConfig(prevConfig => prevConfig ? { ...prevConfig, [name]: value } : null);
    };

    const handleSaveConfig = () => {
        alert('Saving configuration is not implemented yet.');
        console.log('Saving configuration:', config);
    };

    const handleAddItem = (type: string) => alert(`Adding a new ${type} is not implemented yet.`);
    const handleEditItem = (type: string, id: string) => alert(`Editing ${type} ${id} is not implemented yet.`);
    const handleDeleteItem = (type: string, id: string) => alert(`Deleting ${type} ${id} is not implemented yet.`);
    
    return (
      <div className="space-y-8 animate-fade-in">
        <div>
            <h1 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary">Settings & Administration</h1>
            <p className="mt-1 text-light-text-secondary dark:text-dark-text-secondary">Configure system settings and manage dropdown lists</p>
        </div>
        
        <Card>
            <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Icon name="settings" className="h-6 w-6 text-light-text-primary dark:text-dark-text-primary" />
                    <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">System Configuration</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <FormField label="Organization Name">
                        <input type="text" name="organizationName" value={config.organizationName} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" />
                    </FormField>
                    <FormField label="Notification Email">
                        <input type="email" name="notificationEmail" value={config.notificationEmail} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" />
                    </FormField>
                    <FormField label="Default Currency">
                        <select name="defaultCurrency" value={config.defaultCurrency} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                            <option>USD</option>
                            <option>EUR</option>
                            <option>GBP</option>
                        </select>
                    </FormField>
                    <FormField label="Auto-escalation Days">
                        <input type="number" name="autoEscalationDays" value={config.autoEscalationDays} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2" />
                    </FormField>
                    <FormField label="Fiscal Year Start">
                        <select name="fiscalYearStart" value={config.fiscalYearStart} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                            <option>January</option>
                            <option>April</option>
                            <option>July</option>
                            <option>October</option>
                        </select>
                    </FormField>
                     <FormField label="Backup Frequency">
                        <select name="backupFrequency" value={config.backupFrequency} onChange={handleConfigChange} className="block w-full rounded-md bg-light-bg dark:bg-dark-input border-light-border dark:border-dark-border shadow-sm focus:ring-brand-primary focus:border-brand-primary sm:text-sm p-2">
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Monthly</option>
                        </select>
                    </FormField>
                </div>
                 <div className="mt-8 border-t border-light-border dark:border-dark-border pt-5 flex justify-start">
                    <Button onClick={handleSaveConfig} variant="primary">Save Configuration</Button>
                </div>
            </div>
        </Card>
        
        <Card>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                         <Icon name="layers" className="h-6 w-6 text-light-text-primary dark:text-dark-text-primary" />
                         <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">Project Phases</h2>
                    </div>
                    <Button variant="secondary" onClick={() => handleAddItem('Phase')}>
                        <Icon name="plus" className="h-4 w-4 mr-2" />
                        Add Phase
                    </Button>
                </div>
                <div className="overflow-x-auto -mx-6">
                    <table className="min-w-full">
                        <thead className="border-y border-light-border dark:border-dark-border">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-1/4">Phase Name</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-1/2">Description</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-light-border dark:divide-dark-border">
                           {projectPhases.map(item => (
                               <tr key={item.id}>
                                   <td className="px-6 py-4 text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{item.name}</td>
                                   <td className="px-6 py-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">{item.description}</td>
                                   <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                                   <td className="px-6 py-4">
                                       <div className="flex items-center gap-2">
                                           <button onClick={() => handleEditItem('Phase', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="edit" className="h-4 w-4" /></button>
                                           <button onClick={() => handleDeleteItem('Phase', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="trash" className="h-4 w-4" /></button>
                                       </div>
                                   </td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Card>
        
        <Card>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                         <Icon name="layers" className="h-6 w-6 text-light-text-primary dark:text-dark-text-primary" />
                         <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">Departments</h2>
                    </div>
                    <Button variant="secondary" onClick={() => handleAddItem('Department')}>
                        <Icon name="plus" className="h-4 w-4 mr-2" />
                        Add Department
                    </Button>
                </div>
                <div className="overflow-x-auto -mx-6">
                    <table className="min-w-full">
                        <thead className="border-y border-light-border dark:border-dark-border">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-1/4">Department Name</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-1/2">Description</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-light-border dark:divide-dark-border">
                           {departments.map(item => (
                               <tr key={item.id}>
                                   <td className="px-6 py-4 text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{item.name}</td>
                                   <td className="px-6 py-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">{item.description}</td>
                                   <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                                   <td className="px-6 py-4">
                                       <div className="flex items-center gap-2">
                                           <button onClick={() => handleEditItem('Department', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="edit" className="h-4 w-4" /></button>
                                           <button onClick={() => handleDeleteItem('Department', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="trash" className="h-4 w-4" /></button>
                                       </div>
                                   </td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Card>
        
        <Card>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                         <Icon name="layers" className="h-6 w-6 text-light-text-primary dark:text-dark-text-primary" />
                         <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">Risk Levels</h2>
                    </div>
                    <Button variant="secondary" onClick={() => handleAddItem('Risk Level')}>
                        <Icon name="plus" className="h-4 w-4 mr-2" />
                        Add Risk Level
                    </Button>
                </div>
                <div className="overflow-x-auto -mx-6">
                    <table className="min-w-full">
                        <thead className="border-y border-light-border dark:border-dark-border">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[15%]">Risk Level</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary w-[45%]">Description</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Color</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                                <th className="py-3 px-6 text-left text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-light-border dark:divide-dark-border">
                           {riskLevels.map(item => (
                               <tr key={item.id}>
                                   <td className="px-6 py-4 text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{item.level}</td>
                                   <td className="px-6 py-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">{item.description}</td>
                                   <td className="px-6 py-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">{item.color}</td>
                                   <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                                   <td className="px-6 py-4">
                                       <div className="flex items-center gap-2">
                                           <button onClick={() => handleEditItem('Risk Level', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="edit" className="h-4 w-4" /></button>
                                           <button onClick={() => handleDeleteItem('Risk Level', item.id)} className="p-1.5 rounded-md hover:bg-light-border dark:hover:bg-dark-border"><Icon name="trash" className="h-4 w-4" /></button>
                                       </div>
                                   </td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Card>
      </div>
    );
}

export default SettingsView;
