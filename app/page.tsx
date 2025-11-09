'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import DepartmentView from '@/components/DepartmentView';
import TaskCenter from '@/components/TaskCenter';
import { getDepartmentById } from '@/lib/departments';

export default function Home() {
  const [activeView, setActiveView] = useState<'dashboard' | 'department' | 'tasks'>('dashboard');
  const [activeDepartment, setActiveDepartment] = useState<string | null>(null);

  const handleNavigate = (view: string, deptId?: string) => {
    setActiveView(view as any);
    if (deptId) setActiveDepartment(deptId);
  };

  const department = activeDepartment ? getDepartmentById(activeDepartment) : null;

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        activeView={activeView}
        activeDepartment={activeDepartment}
        onViewChange={(view) => {
          setActiveView(view as any);
          if (view === 'dashboard' || view === 'tasks') {
            setActiveDepartment(null);
          }
        }}
        onDepartmentChange={setActiveDepartment}
      />
      <main className="flex-1 overflow-hidden">
        {activeView === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {activeView === 'tasks' && <TaskCenter />}
        {activeView === 'department' && department && <DepartmentView department={department} />}
      </main>
    </div>
  );
}
