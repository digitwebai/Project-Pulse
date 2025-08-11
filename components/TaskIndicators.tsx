import React from 'react';
import { TaskStatus, TaskPriority, Severity, RiskLevel } from '../types';
import { Icon } from './ui/Icon';

export const TaskStatusIndicator: React.FC<{ status: TaskStatus }> = ({ status }) => {
  const statusStyles: Record<TaskStatus, string> = {
    [TaskStatus.NotStarted]: 'bg-gray-200 dark:bg-gray-500/20 text-gray-700 dark:text-gray-300',
    [TaskStatus.InProgress]: 'bg-blue-200 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300',
    [TaskStatus.OnHold]: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-800 dark:text-yellow-300',
    [TaskStatus.Completed]: 'bg-green-200 dark:bg-green-500/20 text-green-700 dark:text-green-300',
    [TaskStatus.Blocked]: 'bg-red-200 dark:bg-red-500/20 text-red-700 dark:text-red-300',
    [TaskStatus.Mitigated]: 'bg-purple-200 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300',
  };
  return <span className={`px-2 py-1 text-xs font-medium rounded-full w-full block text-center ${statusStyles[status]}`}>{status}</span>;
};

export const RiskIssueStatusIndicator: React.FC<{ status: TaskStatus }> = ({ status }) => {
    const statusInfo: Record<TaskStatus, { label: string; dot: string; text: string; } | null> = {
        [TaskStatus.NotStarted]: { label: 'Open', dot: 'bg-red-500', text: 'text-red-800 dark:text-red-300' },
        [TaskStatus.InProgress]: { label: 'In Progress', dot: 'bg-yellow-500', text: 'text-yellow-800 dark:text-yellow-400' },
        [TaskStatus.OnHold]: { label: 'On Hold', dot: 'bg-yellow-500', text: 'text-yellow-800 dark:text-yellow-400' },
        [TaskStatus.Blocked]: { label: 'Blocked', dot: 'bg-red-500', text: 'text-red-800 dark:text-red-300' },
        [TaskStatus.Mitigated]: { label: 'Mitigated', dot: 'bg-green-500', text: 'text-green-800 dark:text-green-400' },
        [TaskStatus.Completed]: { label: 'Resolved', dot: 'bg-green-500', text: 'text-green-800 dark:text-green-400' },
    };
    const info = statusInfo[status];
    if (!info) return null;

    return (
        <span className={`inline-flex items-center gap-2 text-sm font-medium ${info.text}`}>
            <span className={`h-2 w-2 rounded-full ${info.dot}`}></span>
            {info.label}
        </span>
    );
};


export const TaskTypeIndicator: React.FC<{ type: 'risk' | 'issue' }> = ({ type }) => {
    const styles = type === 'risk' 
        ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300'
        : 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300';
    return (
        <span className={`px-2 py-0.5 text-xs font-semibold rounded-md capitalize ${styles}`}>
            {type}
        </span>
    );
};

export const TaskPriorityIndicator: React.FC<{ priority: TaskPriority }> = ({ priority }) => {
    const priorityStyles: Record<TaskPriority, string> = {
        [TaskPriority.Low]: 'text-gray-400 dark:text-gray-400',
        [TaskPriority.Medium]: 'text-yellow-500 dark:text-yellow-400',
        [TaskPriority.High]: 'text-orange-500 dark:text-orange-400',
        [TaskPriority.Urgent]: 'text-red-600 dark:text-red-500',
    };
    const iconName: Record<TaskPriority, keyof typeof Icon.library> = {
        [TaskPriority.Low]: 'priority-low',
        [TaskPriority.Medium]: 'priority-medium',
        [TaskPriority.High]: 'priority-high',
        [TaskPriority.Urgent]: 'priority-urgent',
    };
    return <Icon name={iconName[priority]} className={`h-5 w-5 ${priorityStyles[priority]}`} title={priority}/>
};

export const TaskDifficultyIndicator: React.FC<{ score: number }> = ({ score }) => {
  const getColorClasses = () => {
      if (score <= 3) return 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 ring-green-500/30'; // Easy
      if (score <= 7) return 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-800 dark:text-yellow-300 ring-yellow-500/30'; // Medium
      return 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 ring-red-500/30'; // Hard
  };

  return (
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-1 ring-inset ${getColorClasses()}`}>
          {score}
      </div>
  );
};

export const SeverityIndicator: React.FC<{ severity: Severity }> = ({ severity }) => {
    const styles: Record<Severity, {dot: string, text: string}> = {
        Critical: { dot: 'bg-red-500', text: 'text-red-800 dark:text-red-300' },
        High: { dot: 'bg-orange-500', text: 'text-orange-800 dark:text-orange-300' },
        Medium: { dot: 'bg-yellow-500', text: 'text-yellow-800 dark:text-yellow-300' },
        Low: { dot: 'bg-green-500', text: 'text-green-800 dark:text-green-300' },
    };
    const currentStyle = styles[severity];
    return (
        <span className={`inline-flex items-center gap-2 text-sm font-medium ${currentStyle.text}`}>
            <span className={`h-2 w-2 rounded-full ${currentStyle.dot}`}></span>
            {severity}
        </span>
    );
};

export const RiskLevelIndicator: React.FC<{ level: RiskLevel }> = ({ level }) => {
    const styles: Record<RiskLevel, string> = {
        High: 'bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-300 ring-red-600/20',
        Medium: 'bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300 ring-orange-600/20',
        Low: 'bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-300 ring-green-600/20',
    };
    return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ring-1 ring-inset ${styles[level]}`}>{level}</span>
};