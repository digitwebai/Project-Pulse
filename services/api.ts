





import { Project, Task, TeamMember, TaskStatus, ProjectStatus, TaskPriority, Role, SystemConfiguration, ProjectPhase, Department, RiskLevelSetting, Severity } from '../types';

interface TeamMemberWithPassword extends TeamMember {
    password: string;
}

const initialTeamMembers: TeamMemberWithPassword[] = [
  { id: '1', name: 'Sarah Johnson', avatarUrl: 'https://picsum.photos/seed/alia/100/100', role: Role.MD, title: 'Managing Director', certifications: ['PMP', 'Agile Certified', 'PRINCE2'], password: 'password' },
  { id: '10', name: 'James Brown', avatarUrl: 'https://picsum.photos/seed/james/100/100', role: Role.Director, title: 'Director of Engineering', certifications: [], password: 'password' },
  { id: '12', name: 'Robert Jones', avatarUrl: 'https://picsum.photos/seed/robert/100/100', role: Role.OperationManager, title: 'Operations Manager', certifications: [], password: 'password' },
  { id: '2', name: 'Ben Carter', avatarUrl: 'https://picsum.photos/seed/ben/100/100', role: Role.TeamLeader, title: 'Team Lead', certifications: ['CSM'], password: 'password' },
  { id: '11', name: 'Patricia Williams', avatarUrl: 'https://picsum.photos/seed/patricia/100/100', role: Role.SubTeamLeader, title: 'Sub-team Lead', certifications: [], password: 'password' },
  { id: '3', name: 'Chloe Davis', avatarUrl: 'https://picsum.photos/seed/chloe/100/100', role: Role.Staff, title: 'Frontend Developer', certifications: [], password: 'password' },
  { id: '4', name: 'John Smith', avatarUrl: 'https://picsum.photos/seed/david/100/100', role: Role.Staff, title: 'Backend Developer', certifications: ['AWS Certified'], password: 'password' },
  { id: '5', name: 'Eleanor Green', avatarUrl: 'https://picsum.photos/seed/eleanor/100/100', role: Role.Staff, title: 'UI/UX Designer', certifications: [], password: 'password' },
  { id: '6', name: 'Mike Chen', avatarUrl: 'https://picsum.photos/seed/mike/100/100', role: Role.Staff, title: 'Data Engineer', certifications: [], password: 'password' },
  { id: '7', name: 'Emily Davis', avatarUrl: 'https://picsum.photos/seed/emily/100/100', role: Role.Staff, title: 'API Specialist', certifications: [], password: 'password' },
  { id: '8', name: 'Alex Wilson', avatarUrl: 'https://picsum.photos/seed/alex/100/100', role: Role.Staff, title: 'QA Engineer', certifications: [], password: 'password' },
  { id: '9', name: 'Security Team', avatarUrl: 'https://picsum.photos/seed/security/100/100', role: Role.Staff, title: 'Security Analysts', certifications: [], password: 'password' },
];

const daysFromNow = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

const initialProjects: Project[] = [
  { 
    id: 'p1', 
    name: 'Mobile App Redesign', 
    status: ProjectStatus.InProgress, 
    managerId: '1', 
    phase: 'Development', 
    milestoneDate: daysFromNow(3), 
    code: 'PRJ-001', 
    department: 'Internal - Product Team',
    description: 'Complete redesign of the mobile application to improve user experience and performance. This includes new UI/UX design, performance optimizations, and accessibility improvements.',
    riskLevel: 'High',
    startDate: '2024-01-15T00:00:00.000Z',
    targetEndDate: '2024-04-30T00:00:00.000Z',
    lastUpdate: '2024-01-28T00:00:00.000Z',
    latestComments: 'Facing technical challenges with the new authentication system. Need additional resources for security review.',
    allocatedHours: 150,
    additionalHours: 120,
    team: [
        { memberId: '1', projectRole: 'Lead Developer', allocation: 100 },
        { memberId: '4', projectRole: 'UI/UX Designer', allocation: 80 },
        { memberId: '2', projectRole: 'QA Engineer', allocation: 60 },
    ],
    clientSatisfaction: 4.2,
    overageReason: 'Initial estimates were too optimistic; scope creep from new security requirements added significant development time.',
  },
  { 
    id: 'p2', 
    name: 'CRM Integration', 
    status: ProjectStatus.InProgress, 
    managerId: '4', 
    phase: 'Testing', 
    milestoneDate: daysFromNow(8), 
    code: 'PRJ-002', 
    department: 'Sales',
    description: 'Integrate a new CRM system into our existing sales pipeline.',
    riskLevel: 'Medium',
    startDate: daysAgo(30),
    targetEndDate: daysFromNow(45),
    lastUpdate: daysAgo(2),
    latestComments: 'API testing is proceeding as planned.',
    allocatedHours: 800,
    additionalHours: 0,
    team: [
        { memberId: '4', projectRole: 'Project Lead', allocation: 100 },
        { memberId: '5', projectRole: 'Developer', allocation: 100 },
    ],
    clientSatisfaction: 4.8,
  },
  { 
    id: 'p3', 
    name: 'Nebula Marketing', 
    status: ProjectStatus.OnHold, 
    managerId: '2', 
    phase: 'Planning', 
    milestoneDate: daysFromNow(30), 
    code: 'PRJ-003', 
    department: 'Marketing',
    description: 'Marketing campaign for the new Nebula feature.',
    riskLevel: 'Low',
    startDate: daysAgo(10),
    targetEndDate: daysFromNow(60),
    lastUpdate: daysAgo(3),
    latestComments: 'Campaign on hold pending final budget approval.',
    allocatedHours: 400,
    additionalHours: 0,
    team: [
        { memberId: '2', projectRole: 'Campaign Manager', allocation: 75 },
        { memberId: '3', projectRole: 'Content Creator', allocation: 100 },
    ],
    clientSatisfaction: 4.5,
  },
  { 
    id: 'p4', 
    name: 'UI/UX Refresh', 
    status: ProjectStatus.InProgress, 
    managerId: '2', 
    phase: 'Design', 
    milestoneDate: daysFromNow(45), 
    code: 'PRJ-004', 
    department: 'Design',
    description: 'A quick refresh of all major user-facing UI components.',
    riskLevel: 'Low',
    startDate: daysAgo(5),
    targetEndDate: daysFromNow(45),
    lastUpdate: daysAgo(1),
    latestComments: 'Component library update is in progress.',
    allocatedHours: 300,
    additionalHours: 0,
    team: [
        { memberId: '2', projectRole: 'Lead Designer', allocation: 50 },
        { memberId: '3', projectRole: 'UI Designer', allocation: 100 },
    ],
    clientSatisfaction: 4.9,
  },
  { 
    id: 'p5', 
    name: 'API Integration', 
    status: ProjectStatus.Planning, 
    managerId: '1', 
    phase: 'Implementation', 
    milestoneDate: daysFromNow(60), 
    code: 'PRJ-005', 
    department: 'Operations',
    description: 'Planning for the Q2 major release deployment.',
    riskLevel: 'High',
    startDate: daysAgo(1),
    targetEndDate: daysFromNow(60),
    lastUpdate: daysAgo(1),
    latestComments: 'Initial server provisioning complete.',
    allocatedHours: 500,
    additionalHours: 0,
    team: [
        { memberId: '1', projectRole: 'DevOps Lead', allocation: 100 },
        { memberId: '4', projectRole: 'Backend Engineer', allocation: 100 },
    ],
    clientSatisfaction: 4.0,
  },
  { 
    id: 'p6', 
    name: 'E-commerce Platform', 
    status: ProjectStatus.Completed, 
    managerId: '1', 
    phase: 'Implementation', 
    milestoneDate: daysAgo(30), 
    code: 'PRJ-008', 
    department: 'Sales',
    description: 'A new e-commerce platform.',
    riskLevel: 'Low',
    startDate: daysAgo(120),
    targetEndDate: daysAgo(30),
    lastUpdate: daysAgo(30),
    latestComments: 'Project successfully launched.',
    allocatedHours: 2000,
    additionalHours: 50,
    team: [],
    clientSatisfaction: 4.8,
  },
   { 
    id: 'p7', 
    name: 'Data Migration', 
    status: ProjectStatus.InProgress, 
    managerId: '6', 
    phase: 'Development', 
    milestoneDate: daysFromNow(1), 
    code: 'PRJ-007', 
    department: 'Data',
    description: 'Migrating legacy customer data to new system.',
    riskLevel: 'High',
    startDate: daysAgo(20),
    targetEndDate: daysFromNow(20),
    lastUpdate: daysAgo(1),
    latestComments: 'Validation scripts are failing on edge cases.',
    allocatedHours: 50,
    additionalHours: 0,
    team: [{ memberId: '6', projectRole: 'Lead', allocation: 100 }],
    clientSatisfaction: 0,
  },
  { 
    id: 'p8', 
    name: 'API Integration', 
    status: ProjectStatus.OnHold, 
    managerId: '7',
    phase: 'Testing', 
    milestoneDate: daysFromNow(7), 
    code: 'PRJ-012', 
    department: 'Engineering',
    description: 'Integrating with a third-party analytics API.',
    riskLevel: 'Medium',
    startDate: daysAgo(15),
    targetEndDate: daysFromNow(30),
    lastUpdate: daysAgo(4),
    latestComments: 'Waiting for API key from vendor.',
    allocatedHours: 350,
    additionalHours: 0,
    team: [{ memberId: '7', projectRole: 'Lead', allocation: 100 }],
    clientSatisfaction: 0,
  },
  {
    id: 'p9',
    name: 'Customer Portal',
    status: ProjectStatus.Completed,
    managerId: '1',
    phase: 'Implementation',
    milestoneDate: daysAgo(60),
    code: 'PRJ-013',
    department: 'Support',
    description: 'A portal for customers to manage their accounts.',
    riskLevel: 'Low',
    startDate: daysAgo(180),
    targetEndDate: daysAgo(60),
    lastUpdate: daysAgo(60),
    latestComments: 'Portal live.',
    allocatedHours: 1500,
    additionalHours: 0,
    team: [],
    clientSatisfaction: 4.5,
  },
];


const initialTasks: Task[] = [
  // Risks & Issues
  { id: 'risk-001', code: 'RISK-001', title: 'Third-party API dependency may cause delays', description: 'The external payment API we\'re integrating with has an unstable test environment.', status: TaskStatus.NotStarted, priority: TaskPriority.High, deadline: daysFromNow(30), assigneeId: '1', endUserId: null, projectId: 'p1', difficulty: 8, type: 'risk', severity: Severity.Critical, lastUpdated: daysAgo(1) },
  { id: 'iss-001', code: 'ISS-001', title: 'Database performance degradation', description: 'Legacy database showing significant performance degradation under load.', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: daysFromNow(14), assigneeId: '6', endUserId: null, projectId: 'p7', difficulty: 7, type: 'issue', severity: Severity.High, lastUpdated: daysAgo(0) },
  { id: 'risk-002', code: 'RISK-002', title: 'Resource availability constraints', description: 'Key developer may not be available during final integration week due to scheduled leave.', status: TaskStatus.NotStarted, priority: TaskPriority.Medium, deadline: daysFromNow(25), assigneeId: '4', endUserId: null, projectId: 'p2', difficulty: 6, type: 'risk', severity: Severity.Medium, lastUpdated: daysAgo(2) },
  { id: 'iss-002', code: 'ISS-002', title: 'Security vulnerability in authentication module', description: 'Discovered potential security flaw in the new authentication module.', status: TaskStatus.NotStarted, priority: TaskPriority.Urgent, deadline: daysFromNow(7), assigneeId: '9', endUserId: null, projectId: 'p1', difficulty: 10, type: 'issue', severity: Severity.Critical, lastUpdated: daysAgo(1) },
  { id: 'risk-003', code: 'RISK-003', title: 'Documentation quality concerns', description: 'Third-party API documentation may be insufficient, leading to implementation challenges.', status: TaskStatus.Mitigated, priority: TaskPriority.Low, deadline: daysFromNow(40), assigneeId: '8', endUserId: null, projectId: 'p5', difficulty: 4, type: 'risk', severity: Severity.Low, lastUpdated: daysAgo(4) },

  // P1 - Mobile App Redesign
  { id: 't1', title: 'Design new landing page', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(2), assigneeId: '1', endUserId: '3', projectId: 'p1', difficulty: 7, comments: "Waiting for review on the new mockups. Figma link is attached.", userRequirements: "Needs to be responsive on mobile and tablet. A/B test two different hero sections.", store: [{type: 'link', url: 'https://www.figma.com/file/xyz'}, { type: 'file', name: 'brand-guidelines.pdf', mimeType: 'application/pdf', content: 'data:application/pdf;base64,' + btoa("This is a dummy PDF file.")}], estimatedHours: 40, timeSpent: 40, completedAt: daysAgo(1), lastUpdated: daysAgo(1) },
  { id: 't1_overdue', title: 'Implement new auth flow', description: '', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: daysAgo(1), assigneeId: '1', endUserId: '3', projectId: 'p1', difficulty: 7, estimatedHours: 50, timeSpent: 45, lastUpdated: daysAgo(1) },
  { id: 't5', title: 'User acceptance testing', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.High, deadline: daysFromNow(14), assigneeId: null, endUserId: '5', projectId: 'p1', difficulty: 6, estimatedHours: 30, type: 'task', lastUpdated: daysAgo(5) },
  { id: 't8', title: 'QA for landing page design', description: '', status: TaskStatus.InProgress, priority: TaskPriority.Medium, deadline: daysFromNow(5), assigneeId: '1', endUserId: null, projectId: 'p1', difficulty: 5, estimatedHours: 16, timeSpent: 8, type: 'task', lastUpdated: daysAgo(0) },
  { id: 't24', title: 'Review infrastructure costs', description: '', status: TaskStatus.InProgress, priority: TaskPriority.Medium, deadline: daysFromNow(6), assigneeId: '4', endUserId: '1', projectId: 'p1', difficulty: 6, store: [{type: 'file', name: 'Infra-report.txt', mimeType: 'text/plain', content: 'data:text/plain;base64,'+btoa('Infrastructure cost report text.')}], estimatedHours: 20, timeSpent: 5, type: 'task', lastUpdated: daysAgo(3) },
  // P1 - Issues & Risks (from project detail view)
  { id: 'i-001', title: 'OAuth integration failing in production environment', description: '', status: TaskStatus.OnHold, priority: TaskPriority.Urgent, deadline: daysFromNow(20), assigneeId: '1', endUserId: null, projectId: 'p1', difficulty: 9, type: 'issue', severity: Severity.Critical, statusReason: 'Awaiting vendor patch', lastUpdated: daysAgo(1) },
  { id: 'i-002', title: 'Performance issues on older devices', description: '', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: daysFromNow(30), assigneeId: '4', endUserId: null, projectId: 'p1', difficulty: 7, type: 'issue', severity: Severity.High, lastUpdated: daysAgo(2) },
  { id: 'i-003', title: 'UI inconsistencies on tablet layouts', description: '', status: TaskStatus.InProgress, priority: TaskPriority.Medium, deadline: daysFromNow(25), assigneeId: '2', endUserId: null, projectId: 'p1', difficulty: 5, type: 'issue', severity: Severity.Medium, lastUpdated: daysAgo(3) },
  { id: 'r-001', title: 'Authentication system complexity may delay launch', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.High, deadline: daysFromNow(40), assigneeId: null, endUserId: null, projectId: 'p1', difficulty: 8, type: 'risk', severity: Severity.High, lastUpdated: daysAgo(4) },
  { id: 'r-002', title: 'Resource availability for security review', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.Medium, deadline: daysFromNow(50), assigneeId: null, endUserId: null, projectId: 'p1', difficulty: 6, type: 'risk', severity: Severity.Medium, lastUpdated: daysAgo(4) },

  // Tasks for P2
  { id: 't2', title: 'Develop API endpoints for user auth', description: '', status: TaskStatus.InProgress, priority: TaskPriority.Urgent, deadline: daysFromNow(5), assigneeId: '2', endUserId: null, projectId: 'p2', difficulty: 9, comments: 'OAuth flow implemented, needs security audit.', userRequirements: 'JWT tokens should be used for authentication.', store: [{type: 'link', url: 'https://docs.google.com/document/d/abc'}], estimatedHours: 80, timeSpent: 50, lastUpdated: daysAgo(1) },
  { id: 't4', title: 'Fix bug in payment gateway', description: '', status: TaskStatus.OnHold, priority: TaskPriority.Urgent, deadline: daysFromNow(2), assigneeId: '2', endUserId: '4', projectId: 'p2', difficulty: 8, statusReason: 'Waiting for new credentials from payment provider.', store: [{type: 'file', name: 'credentials.txt', mimeType: 'text/plain', content: 'data:text/plain;base64,' + btoa('user=admin\npass=secret')}, {type: 'file', name: 'provider-docs.pdf', mimeType: 'application/pdf', content: 'data:application/pdf;base64,'+btoa('Provider docs PDF content.')}], estimatedHours: 24, timeSpent: 4, lastUpdated: daysAgo(3) },

  // Tasks for P3
  { id: 't3', title: 'Create marketing content calendar', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.Medium, deadline: daysFromNow(10), assigneeId: '3', endUserId: '1', projectId: 'p3', difficulty: 4, estimatedHours: 20, lastUpdated: daysAgo(10) },
  { id: 't7', title: 'Onboard new marketing intern', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.Low, deadline: daysFromNow(7), assigneeId: '3', endUserId: '3', projectId: 'p3', difficulty: 2, estimatedHours: 10, lastUpdated: daysAgo(7) },
  
  // Tasks for P4
  { id: 't25', title: 'Create wireframes for new dashboard', description: '', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: daysFromNow(10), assigneeId: '3', endUserId: '2', projectId: 'p4', difficulty: 7, estimatedHours: 25, timeSpent: 10, lastUpdated: daysAgo(2) },
  { id: 't26', title: 'Prototype main user flows', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.Medium, deadline: daysFromNow(20), assigneeId: '5', endUserId: '2', projectId: 'p4', difficulty: 6, estimatedHours: 40, lastUpdated: daysAgo(20) },
  // Tasks for P5
  { id: 't27', title: 'Prepare production environment', description: '', status: TaskStatus.NotStarted, priority: TaskPriority.Urgent, deadline: daysFromNow(30), assigneeId: '4', endUserId: '1', projectId: 'p5', difficulty: 8, estimatedHours: 30, lastUpdated: daysAgo(30) },
  // Tasks for P7 (Data Migration - Red)
  { id: 't30', title: 'Schema mapping', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(5), assigneeId: '6', projectId: 'p7', difficulty: 8, estimatedHours: 40, timeSpent: 40, completedAt: daysAgo(5), endUserId: null, lastUpdated: daysAgo(5) },
  { id: 't31', title: 'Run validation scripts', description: '', status: TaskStatus.InProgress, priority: TaskPriority.Urgent, deadline: daysAgo(1), assigneeId: '6', projectId: 'p7', difficulty: 9, estimatedHours: 30, timeSpent: 20, endUserId: null, lastUpdated: daysAgo(1) },
  // Tasks for P8 (API Integration - Yellow)
  { id: 't32', title: 'Connect to third-party API', description: '', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: daysFromNow(10), assigneeId: '7', projectId: 'p8', difficulty: 7, estimatedHours: 50, timeSpent: 30, endUserId: null, lastUpdated: daysAgo(0) },

  // Historical data for performance chart
  { id: 't6', title: 'Deploy Odyssey API to staging', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(2), assigneeId: '4', endUserId: '2', projectId: 'p2', timeSpent: 8, timeSaved: 2, difficulty: 5, completedAt: daysAgo(2), completionReference: 'https://github.com/example/project-pulse/pull/42', store: [{type: 'file', name: 'api-deploy-log.txt', mimeType: 'text/plain', content: 'data:text/plain;base64,'+btoa('Deployment successful.')}], estimatedHours: 10, lastUpdated: daysAgo(2) },
  
  // Month 1 (most recent)
  { id: 't9', title: 'Plan Q3 Team Offsite', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(5), assigneeId: '2', endUserId: '2', projectId: 'p1', difficulty: 4, timeSpent: 10, timeSaved: 6, completedAt: daysAgo(6), estimatedHours: 16, lastUpdated: daysAgo(6) },
  { id: 't10', title: 'Review and Merge PR #125', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(8), assigneeId: '4', endUserId: null, projectId: 'p2', difficulty: 6, timeSpent: 3, timeSaved: 1, completedAt: daysAgo(8), estimatedHours: 4, lastUpdated: daysAgo(8) },
  { id: 't11', title: 'Update Customer Support Documentation', description: '', status: TaskStatus.Completed, priority: TaskPriority.Low, deadline: daysAgo(12), assigneeId: '3', endUserId: '5', projectId: 'p3', difficulty: 3, timeSpent: 8, timeSaved: 0, completedAt: daysAgo(13), estimatedHours: 8, lastUpdated: daysAgo(13) },
  { id: 't12', title: 'Performance analysis of Nebula campaign', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(18), assigneeId: '5', endUserId: '1', projectId: 'p3', difficulty: 7, timeSpent: 15, timeSaved: 5, completedAt: daysAgo(20), estimatedHours: 20, lastUpdated: daysAgo(20) },
  { id: 't13', title: 'Client follow-up call (Phoenix)', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(25), assigneeId: '1', endUserId: '3', projectId: 'p1', difficulty: 2, timeSpent: 1, timeSaved: 1, completedAt: daysAgo(25), estimatedHours: 2, lastUpdated: daysAgo(25) },

  // Month 2
  { id: 't14', title: 'Design Database Schema for New Feature', description: '', status: TaskStatus.Completed, priority: TaskPriority.Urgent, deadline: daysAgo(35), assigneeId: '4', endUserId: '2', projectId: 'p2', difficulty: 9, timeSpent: 30, timeSaved: 10, completedAt: daysAgo(36), estimatedHours: 40, lastUpdated: daysAgo(36) },
  { id: 't15', title: 'Create Social Media Graphics for Odyssey', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(40), assigneeId: '3', endUserId: '1', projectId: 'p2', difficulty: 5, timeSpent: 16, timeSaved: -2, completedAt: daysAgo(40), estimatedHours: 14, lastUpdated: daysAgo(40) },
  { id: 't16', title: 'Write Blog Post on Industry Trends', description: '', status: TaskStatus.Completed, priority: TaskPriority.Low, deadline: daysAgo(45), assigneeId: '5', endUserId: '5', projectId: 'p3', difficulty: 4, timeSpent: 6, timeSaved: 2, completedAt: daysAgo(45), estimatedHours: 8, lastUpdated: daysAgo(45) },
  { id: 't17', title: 'Resolve Critical Server Outage', description: '', status: TaskStatus.Completed, priority: TaskPriority.Urgent, deadline: daysAgo(50), assigneeId: '1', endUserId: null, projectId: 'p1', difficulty: 8, timeSpent: 5, timeSaved: 15, completedAt: daysAgo(50), estimatedHours: 20, lastUpdated: daysAgo(50) },
  { id: 't18', title: 'Update dependencies for Phoenix project', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(55), assigneeId: '2', endUserId: '4', projectId: 'p1', difficulty: 6, timeSpent: 8, timeSaved: 0, completedAt: daysAgo(56), estimatedHours: 8, lastUpdated: daysAgo(56) },

  // Month 3
  { id: 't19', title: 'Initial Project Setup for a new client', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(65), assigneeId: '4', endUserId: '1', projectId: 'p2', difficulty: 7, timeSpent: 22, timeSaved: 8, completedAt: daysAgo(66), estimatedHours: 30, lastUpdated: daysAgo(66) },
  { id: 't20', title: 'Research Competitor Marketing Strategies', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(70), assigneeId: '3', endUserId: '1', projectId: 'p3', difficulty: 6, timeSpent: 20, timeSaved: 4, completedAt: daysAgo(71), estimatedHours: 24, lastUpdated: daysAgo(71) },
  { id: 't21', title: 'Conduct Internal Security Audit', description: '', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: daysAgo(75), assigneeId: '1', endUserId: null, projectId: 'p1', difficulty: 9, timeSpent: 40, timeSaved: -8, completedAt: daysAgo(75), estimatedHours: 32, lastUpdated: daysAgo(75) },
  { id: 't22', title: 'Organize Digital Asset Library', description: '', status: TaskStatus.Completed, priority: TaskPriority.Low, deadline: daysAgo(80), assigneeId: '5', endUserId: '3', projectId: 'p3', difficulty: 3, timeSpent: 10, timeSaved: 2, completedAt: daysAgo(81), estimatedHours: 12, lastUpdated: daysAgo(81) },
  { id: 't23', title: 'Train Staff on New Software', description: '', status: TaskStatus.Completed, priority: TaskPriority.Medium, deadline: daysAgo(85), assigneeId: '2', endUserId: '4', projectId: 'p1', difficulty: 5, timeSpent: 12, timeSaved: 4, completedAt: daysAgo(86), estimatedHours: 16, lastUpdated: daysAgo(86) },
];

// --- Settings Data ---
const initialSystemConfiguration: SystemConfiguration = {
    organizationName: 'StratTrack Corporation',
    notificationEmail: 'admin@strattrack.com',
    defaultCurrency: 'USD',
    autoEscalationDays: 5,
    fiscalYearStart: 'January',
    backupFrequency: 'Daily',
};

const initialProjectPhases: ProjectPhase[] = [
    { id: 'phase1', name: 'Planning', description: 'Initial project planning and requirements gathering', status: 'Active' },
    { id: 'phase2', name: 'Design', description: 'Design and architecture phase', status: 'Active' },
    { id: 'phase3', name: 'Development', description: 'Implementation and coding phase', status: 'Active' },
    { id: 'phase4', name: 'Testing', description: 'Quality assurance and testing', status: 'Active' },
    { id: 'phase5', name: 'Deployment', description: 'Production deployment and go-live', status: 'Active' },
    { id: 'phase6', name: 'Maintenance', description: 'Post-deployment maintenance and support', status: 'Inactive' },
];

const initialDepartments: Department[] = [
    { id: 'dept1', name: 'Marketing', description: 'Marketing and promotional activities', status: 'Active' },
    { id: 'dept2', name: 'Sales', description: 'Sales operations and customer acquisition', status: 'Active' },
    { id: 'dept3', name: 'Engineering', description: 'Software development and technical operations', status: 'Active' },
    { id: 'dept4', name: 'Design', description: 'User experience and visual design', status: 'Active' },
    { id: 'dept5', name: 'IT', description: 'Information technology and infrastructure', status: 'Active' },
    { id: 'dept6', name: 'PMO', description: 'Project Management Office', status: 'Active' },
];

const initialRiskLevels: RiskLevelSetting[] = [
    { id: 'risk1', level: 'Low', description: 'Minimal impact on project objectives', color: 'Green', status: 'Active' },
    { id: 'risk2', level: 'Medium', description: 'Moderate impact on project objectives', color: 'Yellow', status: 'Active' },
    { id: 'risk3', level: 'High', description: 'Significant impact on project objectives', color: 'Red', status: 'Active' },
    { id: 'risk4', level: 'Critical', description: 'Severe impact that may compromise project success', color: 'Red', status: 'Active' },
];


let teamMembers: TeamMemberWithPassword[] = [...initialTeamMembers];
let projects = [...initialProjects];
let tasks = [...initialTasks];
let systemConfiguration = { ...initialSystemConfiguration };
let projectPhases = [...initialProjectPhases];
let departments = [...initialDepartments];
let riskLevels = [...initialRiskLevels];


const simulateNetwork = (delay = 500) => new Promise(res => setTimeout(res, delay));

const stripPassword = (user: TeamMemberWithPassword): TeamMember => {
    const { password, ...publicUser } = user;
    return publicUser;
};

// --- API Functions ---

export const authenticateUser = async (username: string, passwordAttempt: string): Promise<TeamMember> => {
    await simulateNetwork(300);
    const user = teamMembers.find(u => u.name.toLowerCase() === username.trim().toLowerCase());
    if (!user || user.password !== passwordAttempt) {
        throw new Error("Invalid username or password.");
    }
    return stripPassword(user);
};

export const getTeamMembers = async (): Promise<TeamMember[]> => {
  await simulateNetwork();
  return teamMembers.map(stripPassword);
};

export const getProjects = async (): Promise<Project[]> => {
  await simulateNetwork();
  return [...projects];
};

export const getTasks = async (): Promise<Task[]> => {
  await simulateNetwork();
  return [...tasks];
};

export const addTask = async (task: Omit<Task, 'id'>): Promise<Task> => {
    await simulateNetwork();
    
    const taskData = { ...task };

    if (taskData.type === 'issue' || taskData.type === 'risk') {
        const prefix = taskData.type === 'issue' ? 'ISS-' : 'RISK-';
        
        const relevantTasks = tasks.filter(t => t.code && t.code.startsWith(prefix));
        
        let maxNum = 0;
        relevantTasks.forEach(t => {
            if (t.code) {
                const numPart = t.code.substring(prefix.length);
                const num = parseInt(numPart, 10);
                if (!isNaN(num) && num > maxNum) {
                    maxNum = num;
                }
            }
        });
        
        const newNum = maxNum + 1;
        taskData.code = `${prefix}${String(newNum).padStart(3, '0')}`;
    }

    const newTask: Task = {
      ...taskData,
      id: `t${Date.now()}`,
      lastUpdated: new Date().toISOString(),
    };
    tasks.push(newTask);
    return newTask;
};

export const updateTask = async (taskId: string, updates: Partial<Omit<Task, 'id'>>): Promise<Task> => {
    await simulateNetwork();
    let updatedTask: Task | undefined;
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            updatedTask = { ...task, ...updates, lastUpdated: new Date().toISOString() };
            return updatedTask;
        }
        return task;
    });
    if (!updatedTask) throw new Error("Task not found");
    return updatedTask;
};

export const deleteTask = async (taskId: string): Promise<{ id: string }> => {
    await simulateNetwork();
    const initialLength = tasks.length;
    tasks = tasks.filter(task => task.id !== taskId);
    if (tasks.length === initialLength) throw new Error("Task not found");
    return { id: taskId };
};

export const addMember = async (name: string, role: Role, password: string): Promise<TeamMember> => {
    await simulateNetwork();
    const newMember: TeamMemberWithPassword = {
        id: `m${Date.now()}`,
        name,
        avatarUrl: `https://i.pravatar.cc/100?u=${Date.now()}`,
        role,
        password,
        title: role === Role.Staff ? 'Developer' : 'Manager',
        certifications: [],
    };
    teamMembers.push(newMember);
    return stripPassword(newMember);
};

export const deleteMember = async (memberId: string): Promise<{ id: string }> => {
    await simulateNetwork();
    const memberToDelete = teamMembers.find(m => m.id === memberId);
    if (!memberToDelete) throw new Error("Member not found.");

    if (memberToDelete.role === Role.MD) {
        const adminCount = teamMembers.filter(m => m.role === Role.MD).length;
        if (adminCount <= 1) {
            throw new Error("Cannot delete the last MD.");
        }
    }

    teamMembers = teamMembers.filter(m => m.id !== memberId);
    // Unassign tasks
    tasks = tasks.map(t => {
        if (t.assigneeId === memberId || t.endUserId === memberId) {
            const newT = { ...t };
            if (t.assigneeId === memberId) {
                newT.assigneeId = null;
            }
            if (t.endUserId === memberId) {
                newT.endUserId = null;
            }
            return newT;
        }
        return t;
    });

    return { id: memberId };
};

export const updateMemberRole = async (memberId: string, newRole: Role): Promise<TeamMember> => {
    await simulateNetwork();

    const admins = teamMembers.filter(m => m.role === Role.MD);
    const memberToUpdate = teamMembers.find(m => m.id === memberId);

    if (!memberToUpdate) {
        throw new Error("Member not found.");
    }
    
    // Safeguard: prevent demoting the last admin
    if (admins.length === 1 && memberToUpdate.id === admins[0].id && newRole !== Role.MD) {
        throw new Error("Cannot change the role of the last MD.");
    }

    let updatedMember: TeamMemberWithPassword | undefined;
    teamMembers = teamMembers.map(m => {
        if (m.id === memberId) {
            updatedMember = { ...m, role: newRole };
            return updatedMember;
        }
        return m;
    });

    if (!updatedMember) throw new Error("Update failed unexpectedly.");
    return stripPassword(updatedMember);
};


export const addProject = async (name: string, allocatedHours: number, department: string): Promise<Project> => {
    await simulateNetwork();
    const newProject: Project = {
        id: `p${Date.now()}`,
        name,
        status: ProjectStatus.Planning,
        managerId: '1', // Default to first user
        phase: 'Planning',
        milestoneDate: daysFromNow(30),
        code: `PRJ-${Math.floor(Math.random() * 900) + 100}`,
        department,
        description: 'Newly created project. Please add a description.',
        riskLevel: 'Medium',
        startDate: new Date().toISOString(),
        targetEndDate: daysFromNow(90),
        lastUpdate: new Date().toISOString(),
        latestComments: 'Project created.',
        allocatedHours,
        additionalHours: 0,
        team: [{ memberId: '1', projectRole: 'Manager', allocation: 100 }],
        clientSatisfaction: 0,
    };
    projects.push(newProject);
    return newProject;
};

export const updateProject = async (projectId: string, updates: Partial<Omit<Project, 'id'>>): Promise<Project> => {
    await simulateNetwork();
    let updatedProject: Project | undefined;
    projects = projects.map(p => {
        if (p.id === projectId) {
            updatedProject = { ...p, ...updates };
            return updatedProject;
        }
        return p;
    });
    if (!updatedProject) throw new Error("Project not found");
    return updatedProject;
};

export const updateProjectStatus = async (projectId: string, status: ProjectStatus): Promise<Project> => {
    await simulateNetwork();
    let updatedProject: Project | undefined;
    projects = projects.map(p => {
        if (p.id === projectId) {
            updatedProject = { ...p, status };
            return updatedProject;
        }
        return p;
    });
    if (!updatedProject) throw new Error("Project not found");
    return updatedProject;
};

export const deleteProject = async (projectId: string): Promise<{ id: string }> => {
    await simulateNetwork();
    // Cascade delete tasks
    tasks = tasks.filter(task => task.projectId !== projectId);
    // Delete project
    projects = projects.filter(project => project.id !== projectId);
    return { id: projectId };
};

// --- Settings API ---

export const getSystemConfiguration = async (): Promise<SystemConfiguration> => {
    await simulateNetwork(100);
    return { ...systemConfiguration };
};

export const getProjectPhases = async (): Promise<ProjectPhase[]> => {
    await simulateNetwork(100);
    return [...projectPhases];
};

export const getDepartments = async (): Promise<Department[]> => {
    await simulateNetwork(100);
    return [...departments];
};

export const getRiskLevels = async (): Promise<RiskLevelSetting[]> => {
    await simulateNetwork(100);
    return [...riskLevels];
};