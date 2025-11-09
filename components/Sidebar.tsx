'use client';

import { departments } from '@/lib/departments';
import { Users, DollarSign, Monitor, TrendingUp, Settings, ShoppingCart, CheckSquare, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

const iconMap: Record<string, any> = {
  Users,
  DollarSign,
  Monitor,
  TrendingUp,
  Settings,
  ShoppingCart
};

interface SidebarProps {
  activeView: string;
  activeDepartment: string | null;
  onViewChange: (view: string) => void;
  onDepartmentChange: (deptId: string) => void;
}

export default function Sidebar({ activeView, activeDepartment, onViewChange, onDepartmentChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`${collapsed ? 'w-16' : 'w-64'} bg-gray-900 text-white flex flex-col transition-all duration-300`}>
      <div className="p-4 border-b border-gray-800">
        <h1 className={`font-bold text-xl ${collapsed ? 'hidden' : 'block'}`}>Company AI</h1>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-2 text-gray-400 hover:text-white text-sm"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin p-2">
        <button
          onClick={() => onViewChange('dashboard')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors ${
            activeView === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-800'
          }`}
        >
          <LayoutDashboard size={20} />
          {!collapsed && <span>Dashboard</span>}
        </button>

        <button
          onClick={() => onViewChange('tasks')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-4 transition-colors ${
            activeView === 'tasks' ? 'bg-blue-600' : 'hover:bg-gray-800'
          }`}
        >
          <CheckSquare size={20} />
          {!collapsed && <span>Task Center</span>}
        </button>

        {!collapsed && (
          <div className="text-xs text-gray-400 uppercase tracking-wider px-3 py-2">
            Departments
          </div>
        )}

        {departments.map((dept) => {
          const Icon = iconMap[dept.icon];
          return (
            <button
              key={dept.id}
              onClick={() => {
                onViewChange('department');
                onDepartmentChange(dept.id);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors ${
                activeView === 'department' && activeDepartment === dept.id
                  ? 'bg-blue-600'
                  : 'hover:bg-gray-800'
              }`}
            >
              <div className={`p-1.5 rounded ${dept.color}`}>
                <Icon size={16} />
              </div>
              {!collapsed && <span className="text-sm">{dept.name}</span>}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-4 border-t border-gray-800">
          <div className="text-xs text-gray-400">
            Smart AI Assistant v1.0
          </div>
        </div>
      )}
    </div>
  );
}
