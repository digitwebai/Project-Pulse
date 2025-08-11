
import React, { useMemo } from 'react';
import { Icon } from './ui/Icon';
import { Role, TeamMember } from '../types';

const isLeader = (role: Role) => [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader, Role.TeamLeader, Role.SubTeamLeader].includes(role);
const isAdmin = (role: Role) => [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader].includes(role);

const allNavItems = [
    { id: 'dashboard', name: 'Dashboard', icon: 'dashboard', roles: Object.values(Role) },
    { id: 'projects', name: 'Projects', icon: 'briefcase', roles: [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader, Role.TeamLeader, Role.SubTeamLeader] },
    { id: 'risks-issues', name: 'Risks & Issues', icon: 'alert-triangle', roles: [Role.MD, Role.Director, Role.AdminManager, Role.OperationManager, Role.SuperLeader, Role.TeamLeader, Role.SubTeamLeader] },
    { id: 'settings', name: 'Settings & Administration', icon: 'settings', roles: [Role.MD, Role.Director, Role.AdminManager] },
];

interface SidebarProps {
    activeTab: string;
    onTabChange: (id: string) => void;
    isCollapsed: boolean;
    onToggle: () => void;
    currentUser: TeamMember;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isCollapsed, onToggle, currentUser }) => {

    const navItems = useMemo(() => {
        return allNavItems.filter(item => item.roles.includes(currentUser.role));
    }, [currentUser.role]);

    return (
        <aside className={`fixed top-0 left-0 h-full bg-light-card dark:bg-dark-card border-r border-light-border dark:border-dark-border flex flex-col z-50 transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className={`flex items-center gap-3 h-20 border-b border-light-border dark:border-dark-border px-6 flex-shrink-0 ${isCollapsed ? 'justify-center' : ''}`}>
                <Icon name="logo" className="h-8 w-8 text-brand-primary flex-shrink-0" />
                <h1 className={`text-2xl font-bold text-light-text-primary dark:text-dark-text-primary tracking-tight whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
                    Project Pulse
                </h1>
            </div>
            <nav className="flex-1 px-4 py-6 overflow-y-auto">
                <ul className="space-y-2">
                    {navItems.map((item) => {
                        const isActive = item.id === activeTab;
                        return (
                            <li key={item.id} className="relative group">
                                <button
                                    onClick={() => onTabChange(item.id)}
                                    className={`w-full flex items-center gap-3 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-inset
                                        ${isCollapsed ? 'justify-center px-0' : 'px-4'}
                                        ${isActive
                                            ? 'bg-brand-primary/10 text-brand-primary'
                                            : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-border dark:hover:bg-dark-border/50 hover:text-light-text-primary dark:hover:text-dark-text-primary'
                                        }`}
                                >
                                    <Icon name={item.icon} className="h-5 w-5 flex-shrink-0" />
                                    <span className={`whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>{item.name}</span>
                                </button>
                                {isCollapsed && (
                                   <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2 py-1 bg-light-bg dark:bg-dark-bg text-light-text-primary dark:text-dark-text-primary text-xs font-medium rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                                       {item.name}
                                   </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>
            <div className="mt-auto border-t border-light-border dark:border-dark-border p-4">
                <button
                    onClick={onToggle}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-border dark:hover:bg-dark-border/50 hover:text-light-text-primary dark:hover:text-dark-text-primary"
                >
                    <Icon name="chevrons-left" className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
                    <span className={`whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>Collapse</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;