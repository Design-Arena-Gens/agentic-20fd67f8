'use client';

import { Tool, Department } from '@/types';
import { ArrowLeft, Send } from 'lucide-react';
import { useState } from 'react';

interface ToolInterfaceProps {
  tool: Tool;
  department: Department;
  onBack: () => void;
}

export default function ToolInterface({ tool, department, onBack }: ToolInterfaceProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const renderFormTool = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Title / Subject
        </label>
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter title"
          value={formData.title || ''}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description / Details
        </label>
        <textarea
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
          placeholder="Enter details"
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Priority
        </label>
        <select
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.priority || 'medium'}
          onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
      >
        <Send size={18} />
        Submit
      </button>
      {submitted && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          ✓ Submitted successfully! Your request has been recorded.
        </div>
      )}
    </form>
  );

  const renderCalculatorTool = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Input Value
        </label>
        <input
          type="number"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter amount"
          value={formData.amount || ''}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Period
        </label>
        <select
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.period || 'monthly'}
          onChange={(e) => setFormData({ ...formData, period: e.target.value })}
        >
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>
      <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
        <div className="text-sm text-gray-600 mb-2">Calculated Result</div>
        <div className="text-3xl font-bold text-blue-600">
          ${formData.amount ? (parseFloat(formData.amount) * 1.15).toFixed(2) : '0.00'}
        </div>
        <div className="text-sm text-gray-500 mt-2">
          Based on current parameters
        </div>
      </div>
    </div>
  );

  const renderViewerTool = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">42</div>
          <div className="text-sm text-gray-600 mt-1">Active Items</div>
        </div>
        <div className="p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">89%</div>
          <div className="text-sm text-gray-600 mt-1">Completion Rate</div>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">12</div>
          <div className="text-sm text-gray-600 mt-1">Pending Review</div>
        </div>
      </div>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Item</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">Item {i}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">${(Math.random() * 1000).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderWorkflowTool = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        {[
          { step: 1, title: 'Initial Setup', status: 'completed' },
          { step: 2, title: 'Review & Approval', status: 'current' },
          { step: 3, title: 'Implementation', status: 'pending' },
          { step: 4, title: 'Verification', status: 'pending' },
        ].map((item) => (
          <div
            key={item.step}
            className={`p-4 border-2 rounded-lg ${
              item.status === 'completed' ? 'border-green-500 bg-green-50' :
              item.status === 'current' ? 'border-blue-500 bg-blue-50' :
              'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  item.status === 'completed' ? 'bg-green-500 text-white' :
                  item.status === 'current' ? 'bg-blue-500 text-white' :
                  'bg-gray-300 text-gray-600'
                }`}>
                  {item.status === 'completed' ? '✓' : item.step}
                </div>
                <div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-gray-600 capitalize">{item.status}</div>
                </div>
              </div>
              {item.status === 'current' && (
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                  Continue
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white border-b px-6 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3"
        >
          <ArrowLeft size={18} />
          Back to Tools
        </button>
        <h2 className="text-xl font-bold text-gray-900">{tool.name}</h2>
        <p className="text-gray-600 mt-1">{tool.description}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="max-w-4xl mx-auto">
          {tool.type === 'form' && renderFormTool()}
          {tool.type === 'calculator' && renderCalculatorTool()}
          {tool.type === 'viewer' && renderViewerTool()}
          {tool.type === 'workflow' && renderWorkflowTool()}
        </div>
      </div>
    </div>
  );
}
