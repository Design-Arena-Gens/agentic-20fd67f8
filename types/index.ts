export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  tools: Tool[];
  chatEnabled: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  type: 'form' | 'calculator' | 'viewer' | 'workflow';
  component?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  department: string;
  status: 'pending' | 'in_progress' | 'needs_review' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
  recurringSchedule?: string;
  assignedTo?: string;
  metadata?: Record<string, any>;
}

export interface TaskFilter {
  status?: string[];
  department?: string[];
  priority?: string[];
}
