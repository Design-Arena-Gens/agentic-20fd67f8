'use client';

import { useState } from 'react';
import { Department, Tool } from '@/types';
import { MessageSquare, Wrench } from 'lucide-react';
import ChatInterface from './ChatInterface';
import ToolInterface from './ToolInterface';

interface DepartmentViewProps {
  department: Department;
}

export default function DepartmentView({ department }: DepartmentViewProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'tools'>('tools');
  const [activeTool, setActiveTool] = useState<Tool | null>(null);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{department.name}</h1>
            <p className="text-gray-600 mt-1">{department.description}</p>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => {
              setActiveTab('tools');
              setActiveTool(null);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'tools'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Wrench size={18} />
            Tools
          </button>
          {department.chatEnabled && (
            <button
              onClick={() => {
                setActiveTab('chat');
                setActiveTool(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'chat'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <MessageSquare size={18} />
              Chat
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' ? (
          <ChatInterface departmentName={department.name} departmentId={department.id} />
        ) : activeTool ? (
          <ToolInterface tool={activeTool} department={department} onBack={() => setActiveTool(null)} />
        ) : (
          <div className="p-6 overflow-y-auto h-full scrollbar-thin">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {department.tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool)}
                  className="p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">{tool.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      tool.type === 'form' ? 'bg-blue-100 text-blue-700' :
                      tool.type === 'calculator' ? 'bg-green-100 text-green-700' :
                      tool.type === 'viewer' ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {tool.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{tool.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
