import { Department } from '@/types';

export const departments: Department[] = [
  {
    id: 'hr',
    name: 'Human Resources',
    icon: 'Users',
    color: 'bg-blue-500',
    description: 'Employee management, recruitment, and HR operations',
    chatEnabled: true,
    tools: [
      {
        id: 'onboarding',
        name: 'Employee Onboarding',
        description: 'Guided onboarding workflow for new hires',
        type: 'workflow'
      },
      {
        id: 'time-off',
        name: 'Time Off Request',
        description: 'Submit and manage time off requests',
        type: 'form'
      },
      {
        id: 'benefits',
        name: 'Benefits Calculator',
        description: 'Calculate and compare benefit options',
        type: 'calculator'
      }
    ]
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'DollarSign',
    color: 'bg-green-500',
    description: 'Financial planning, budgeting, and expense management',
    chatEnabled: true,
    tools: [
      {
        id: 'expense-report',
        name: 'Expense Report',
        description: 'Submit expense reports for reimbursement',
        type: 'form'
      },
      {
        id: 'budget-tracker',
        name: 'Budget Tracker',
        description: 'Track department budgets and spending',
        type: 'viewer'
      },
      {
        id: 'roi-calculator',
        name: 'ROI Calculator',
        description: 'Calculate return on investment for projects',
        type: 'calculator'
      }
    ]
  },
  {
    id: 'it',
    name: 'IT Support',
    icon: 'Monitor',
    color: 'bg-purple-500',
    description: 'Technical support and IT infrastructure',
    chatEnabled: true,
    tools: [
      {
        id: 'ticket',
        name: 'Submit Ticket',
        description: 'Create IT support ticket',
        type: 'form'
      },
      {
        id: 'asset-request',
        name: 'Asset Request',
        description: 'Request new hardware or software',
        type: 'form'
      },
      {
        id: 'system-status',
        name: 'System Status',
        description: 'View company system status',
        type: 'viewer'
      }
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing',
    icon: 'TrendingUp',
    color: 'bg-pink-500',
    description: 'Marketing campaigns, analytics, and content',
    chatEnabled: true,
    tools: [
      {
        id: 'campaign-planner',
        name: 'Campaign Planner',
        description: 'Plan and schedule marketing campaigns',
        type: 'workflow'
      },
      {
        id: 'analytics',
        name: 'Analytics Dashboard',
        description: 'View marketing performance metrics',
        type: 'viewer'
      },
      {
        id: 'content-calendar',
        name: 'Content Calendar',
        description: 'Manage content publishing schedule',
        type: 'viewer'
      }
    ]
  },
  {
    id: 'operations',
    name: 'Operations',
    icon: 'Settings',
    color: 'bg-orange-500',
    description: 'Daily operations, workflows, and process management',
    chatEnabled: true,
    tools: [
      {
        id: 'workflow-builder',
        name: 'Workflow Builder',
        description: 'Create and manage automated workflows',
        type: 'workflow'
      },
      {
        id: 'inventory',
        name: 'Inventory Management',
        description: 'Track and manage inventory levels',
        type: 'viewer'
      },
      {
        id: 'vendor-portal',
        name: 'Vendor Portal',
        description: 'Manage vendor relationships',
        type: 'form'
      }
    ]
  },
  {
    id: 'sales',
    name: 'Sales',
    icon: 'ShoppingCart',
    color: 'bg-cyan-500',
    description: 'Sales pipeline, CRM, and deal management',
    chatEnabled: true,
    tools: [
      {
        id: 'lead-qualifier',
        name: 'Lead Qualifier',
        description: 'Qualify and score leads',
        type: 'form'
      },
      {
        id: 'pipeline',
        name: 'Pipeline View',
        description: 'View sales pipeline and deals',
        type: 'viewer'
      },
      {
        id: 'quote-generator',
        name: 'Quote Generator',
        description: 'Generate sales quotes and proposals',
        type: 'calculator'
      }
    ]
  }
];

export function getDepartmentById(id: string): Department | undefined {
  return departments.find(dept => dept.id === id);
}
