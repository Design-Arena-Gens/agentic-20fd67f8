'use client';

import { departments } from '@/lib/departments';
import { mockTasks } from '@/lib/mockData';
import { Users, DollarSign, Monitor, TrendingUp, Settings, ShoppingCart, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const iconMap: Record<string, any> = {
  Users,
  DollarSign,
  Monitor,
  TrendingUp,
  Settings,
  ShoppingCart
};

interface DashboardProps {
  onNavigate: (view: string, deptId?: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const recentTasks = mockTasks.filter(t => t.status === 'needs_review' || t.status === 'in_progress').slice(0, 5);

  const tasksByDept = departments.map(dept => ({
    ...dept,
    taskCount: mockTasks.filter(t => t.department === dept.id).length,
    activeCount: mockTasks.filter(t => t.department === dept.id && t.status !== 'completed').length
  }));

  return (
    <div className="h-full overflow-y-auto bg-gray-50 scrollbar-thin">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your company AI assistant</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="text-blue-100">Active Tasks</div>
              <Clock className="text-blue-200" size={24} />
            </div>
            <div className="text-4xl font-bold mb-2">
              {mockTasks.filter(t => t.status !== 'completed').length}
            </div>
            <div className="text-blue-100 text-sm">Across all departments</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="text-orange-100">Needs Review</div>
              <AlertCircle className="text-orange-200" size={24} />
            </div>
            <div className="text-4xl font-bold mb-2">
              {mockTasks.filter(t => t.status === 'needs_review').length}
            </div>
            <div className="text-orange-100 text-sm">Requiring attention</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="text-green-100">Completed Today</div>
              <CheckCircle2 className="text-green-200" size={24} />
            </div>
            <div className="text-4xl font-bold mb-2">
              {mockTasks.filter(t => t.status === 'completed').length}
            </div>
            <div className="text-green-100 text-sm">Tasks finished</div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Departments</h2>
            <button
              onClick={() => onNavigate('tasks')}
              className="text-blue-500 hover:text-blue-600 text-sm font-medium"
            >
              View All Tasks →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasksByDept.map(dept => {
              const Icon = iconMap[dept.icon];
              return (
                <button
                  key={dept.id}
                  onClick={() => onNavigate('department', dept.id)}
                  className="bg-white p-5 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all text-left"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-3 rounded-lg ${dept.color}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">{dept.activeCount}</div>
                      <div className="text-xs text-gray-500">active</div>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{dept.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{dept.description}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{dept.tools.length} tools available</span>
                    <span>•</span>
                    <span>{dept.taskCount} total tasks</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="divide-y">
              {recentTasks.map(task => {
                const dept = departments.find(d => d.id === task.department);
                return (
                  <div key={task.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded text-xs ${dept?.color} text-white`}>
                            {dept?.name}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            task.status === 'needs_review' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {task.status.replace('_', ' ')}
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900">{task.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
