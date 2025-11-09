import { Task } from '@/types';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Review quarterly expense reports',
    description: 'Q4 expense reports need approval and processing',
    department: 'finance',
    status: 'needs_review',
    priority: 'high',
    createdAt: new Date('2025-11-05'),
    updatedAt: new Date('2025-11-08'),
    recurringSchedule: 'Quarterly',
    assignedTo: 'Finance Team'
  },
  {
    id: '2',
    title: 'New hire onboarding: Sarah Johnson',
    description: 'Complete onboarding checklist for new marketing coordinator',
    department: 'hr',
    status: 'in_progress',
    priority: 'high',
    createdAt: new Date('2025-11-07'),
    updatedAt: new Date('2025-11-09'),
    assignedTo: 'HR Team'
  },
  {
    id: '3',
    title: 'Monthly system backup verification',
    description: 'Verify all system backups completed successfully',
    department: 'it',
    status: 'completed',
    priority: 'medium',
    createdAt: new Date('2025-11-01'),
    updatedAt: new Date('2025-11-09'),
    recurringSchedule: 'Monthly',
    assignedTo: 'IT Operations'
  },
  {
    id: '4',
    title: 'Campaign performance analysis',
    description: 'Analyze performance metrics for October campaigns',
    department: 'marketing',
    status: 'needs_review',
    priority: 'medium',
    createdAt: new Date('2025-11-06'),
    updatedAt: new Date('2025-11-08'),
    recurringSchedule: 'Monthly',
    assignedTo: 'Marketing Analytics'
  },
  {
    id: '5',
    title: 'Inventory audit',
    description: 'Quarterly inventory reconciliation',
    department: 'operations',
    status: 'pending',
    priority: 'medium',
    createdAt: new Date('2025-11-08'),
    updatedAt: new Date('2025-11-08'),
    recurringSchedule: 'Quarterly',
    assignedTo: 'Operations Team'
  },
  {
    id: '6',
    title: 'Update benefits documentation',
    description: '2026 benefits enrollment materials need updating',
    department: 'hr',
    status: 'in_progress',
    priority: 'high',
    createdAt: new Date('2025-11-04'),
    updatedAt: new Date('2025-11-09'),
    assignedTo: 'HR Benefits'
  },
  {
    id: '7',
    title: 'Q4 pipeline review',
    description: 'Review and clean up sales pipeline for Q4 close',
    department: 'sales',
    status: 'needs_review',
    priority: 'high',
    createdAt: new Date('2025-11-07'),
    updatedAt: new Date('2025-11-09'),
    recurringSchedule: 'Quarterly',
    assignedTo: 'Sales Management'
  },
  {
    id: '8',
    title: 'Security patch deployment',
    description: 'Deploy critical security patches to all servers',
    department: 'it',
    status: 'pending',
    priority: 'high',
    createdAt: new Date('2025-11-09'),
    updatedAt: new Date('2025-11-09'),
    assignedTo: 'IT Security'
  },
  {
    id: '9',
    title: 'Vendor contract renewals',
    description: 'Review and renew vendor contracts expiring this month',
    department: 'operations',
    status: 'needs_review',
    priority: 'medium',
    createdAt: new Date('2025-11-05'),
    updatedAt: new Date('2025-11-08'),
    recurringSchedule: 'Monthly',
    assignedTo: 'Procurement'
  },
  {
    id: '10',
    title: 'Budget variance report',
    description: 'Analyze budget vs actual spending for all departments',
    department: 'finance',
    status: 'pending',
    priority: 'medium',
    createdAt: new Date('2025-11-08'),
    updatedAt: new Date('2025-11-08'),
    recurringSchedule: 'Monthly',
    assignedTo: 'Financial Planning'
  }
];
