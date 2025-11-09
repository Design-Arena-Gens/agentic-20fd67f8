'use client';

import { useState } from 'react';
import { Task, TaskFilter } from '@/types';
import { mockTasks } from '@/lib/mockData';
import { departments } from '@/lib/departments';
import { Clock, AlertCircle, CheckCircle2, Play, Filter } from 'lucide-react';
import { format } from 'date-fns';

export default function TaskCenter() {
  const [tasks] = useState<Task[]>(mockTasks);
  const [filter, setFilter] = useState<TaskFilter>({});
  const [showFilters, setShowFilters] = useState(false);

  const filteredTasks = tasks.filter(task => {
    if (filter.status?.length && !filter.status.includes(task.status)) return false;
    if (filter.department?.length && !filter.department.includes(task.department)) return false;
    if (filter.priority?.length && !filter.priority.includes(task.priority)) return false;
    return true;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="text-green-500" size={20} />;
      case 'in_progress': return <Play className="text-blue-500" size={20} />;
      case 'needs_review': return <AlertCircle className="text-orange-500" size={20} />;
      default: return <Clock className="text-gray-400" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'needs_review': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const statusCounts = {
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    needs_review: tasks.filter(t => t.status === 'needs_review').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Task Center</h1>
            <p className="text-gray-600 mt-1">Monitor and manage recurring tasks across all departments</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <Filter size={18} />
            Filters
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Clock size={16} />
              <span className="text-sm font-medium">Pending</span>
            </div>
            <div className="text-2xl font-bold">{statusCounts.pending}</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <Play size={16} />
              <span className="text-sm font-medium">In Progress</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{statusCounts.in_progress}</div>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center gap-2 text-orange-600 mb-1">
              <AlertCircle size={16} />
              <span className="text-sm font-medium">Needs Review</span>
            </div>
            <div className="text-2xl font-bold text-orange-600">{statusCounts.needs_review}</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <CheckCircle2 size={16} />
              <span className="text-sm font-medium">Completed</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{statusCounts.completed}</div>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <div className="flex flex-wrap gap-2">
                {['pending', 'in_progress', 'needs_review', 'completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => {
                      const current = filter.status || [];
                      setFilter({
                        ...filter,
                        status: current.includes(status)
                          ? current.filter(s => s !== status)
                          : [...current, status]
                      });
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      filter.status?.includes(status)
                        ? 'bg-blue-500 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {status.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              <div className="flex flex-wrap gap-2">
                {departments.map(dept => (
                  <button
                    key={dept.id}
                    onClick={() => {
                      const current = filter.department || [];
                      setFilter({
                        ...filter,
                        department: current.includes(dept.id)
                          ? current.filter(d => d !== dept.id)
                          : [...current, dept.id]
                      });
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      filter.department?.includes(dept.id)
                        ? 'bg-blue-500 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="space-y-3">
          {filteredTasks.map(task => {
            const dept = departments.find(d => d.id === task.department);
            return (
              <div
                key={task.id}
                className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(task.status)}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{task.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mt-3 pt-3 border-t">
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-1 rounded text-xs ${dept?.color} text-white`}>
                      {dept?.name}
                    </span>
                    {task.assignedTo && (
                      <span>Assigned to: {task.assignedTo}</span>
                    )}
                    {task.recurringSchedule && (
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {task.recurringSchedule}
                      </span>
                    )}
                  </div>
                  <span>Updated {format(task.updatedAt, 'MMM d, yyyy')}</span>
                </div>

                {task.status === 'needs_review' && (
                  <div className="mt-3 flex gap-2">
                    <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">
                      Approve
                    </button>
                    <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm">
                      Request Changes
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
