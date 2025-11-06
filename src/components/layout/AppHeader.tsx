"use client";

import { ChevronDown } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
              <span className="text-white text-sm font-bold">T</span>
            </div>
            <span className="text-xl font-bold text-gray-900">ticktock</span>
          </div>
          <nav className="flex items-center space-x-6">
            <a href="#" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
              Timesheets
            </a>
          </nav>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-gray-700">John Doe</span>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}