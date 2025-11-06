"use client";

import { useState, useCallback } from 'react';
import { DailyTasks } from './DailyTasks';
import { ProgressBar } from './ProgressBar';
import { TimesheetDetail } from '@/types/timesheet';

interface TimesheetDetailClientProps {
  weekId: string;
  initialData: TimesheetDetail;
  allDatesInWeek: string[];
}

export function TimesheetDetailClient({ weekId, initialData, allDatesInWeek }: TimesheetDetailClientProps) {
  const [data, setData] = useState(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch(`/api/timesheets/${weekId}`, {
        cache: 'no-store'
      });
      if (response.ok) {
        const newData = await response.json();
        setData(newData);
      }
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [weekId]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 max-w-5xl mx-auto">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">This week's timesheet</h1>
          <p className="text-md text-gray-500 mt-1">{data.dateRange}</p>
        </div>
        <ProgressBar currentHours={data.totalHours} targetHours={40} />
      </header>

      {/* Daily Task List Section */}
      <main className="space-y-8">
        {allDatesInWeek.map(date => (
          <DailyTasks
            key={date}
            date={date}
            tasks={data.tasksByDate[date] || []}
            weekId={weekId}
            onTaskAdded={refreshData}
          />
        ))}
      </main>

      {/* Footer Section */}
      <footer className="text-center text-gray-500 text-xs mt-8 pt-6 border-t border-gray-200">
        © 2024 tentwenty. All rights reserved.
      </footer>

      {/* Loading overlay */}
      {isRefreshing && (
        <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-4 shadow-lg">
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span className="text-sm text-gray-600">Updating...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}