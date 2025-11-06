"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import StatusBadge from "./StatusBadge";
import { fetcher } from "@/lib/fetcher";

// This interface defines the shape of the timesheet data objects
interface WeeklyTimesheet {
  id: number;
  week: number;
  dateRange: string;
  status: string;
}

// This component generates the correct action link ("View", "Update", or "Create")
// based on the timesheet's status and week ID.
const TimesheetActions = ({ status, weekId }: { status: string; weekId: number }) => {
  const actionMap: { [key: string]: string } = {
    'completed': 'View',
    'incomplete': 'Update',
    'missing': 'Create'
  };
  const actionText = actionMap[status];
  console.log('weekId', weekId);
  return (
    <Link href={`/dashboard/timesheet/${weekId}`} className="text-blue-600 font-semibold hover:underline">
      {actionText}
    </Link>
  );
};


export default function TimesheetTable({ userEmail }: { userEmail: string }) {
  const [timesheets, setTimesheets] = useState<WeeklyTimesheet[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const itemsPerPage = 5;

  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  });

  // Handle hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // This effect hook re-fetches the timesheet data whenever a filter or the page number changes.
  useEffect(() => {
    if (isMounted) {
      loadTimesheets();
    }
  }, [statusFilter, currentPage, dateRange, isMounted]);

  // This async function handles fetching the data from the API endpoint.
  async function loadTimesheets() {
    setIsLoading(true);
    let query = `?status=${statusFilter}&page=${currentPage}&limit=${itemsPerPage}`;
    if (dateRange.startDate) query += `&startDate=${dateRange.startDate}`;
    if (dateRange.endDate) query += `&endDate=${dateRange.endDate}`;
    
    try {
      const response = await fetcher(`/api/timesheets${query}`);
      setTimesheets(response.data || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error("Failed to load timesheets:", error);
      setTimesheets([]); // Clear timesheets on error to prevent displaying stale data
    } finally {
      setIsLoading(false);
    }
  }

  // This handler updates the date range state when the user changes a date input.
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setCurrentPage(1); // Reset to the first page when filters change
  };

  // This helper function generates the page number buttons for pagination.
  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`px-3 py-1 rounded-md text-sm ${
            currentPage === i
              ? 'bg-blue-600 text-white font-bold'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  // Prevent hydration mismatch by not rendering dynamic content until mounted
  if (!isMounted) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Your Timesheets</h1>
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">Your Timesheets</h1>
      
      {/* Filters Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
        <div className="flex items-center gap-2">
            <label htmlFor="startDate" className="text-sm font-medium text-gray-600">From:</label>
            <input 
                type="date"
                id="startDate"
                name="startDate"
                value={dateRange.startDate}
                onChange={handleDateChange}
                className="border border-gray-300 rounded-md px-3 py-1.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div className="flex items-center gap-2">
            <label htmlFor="endDate" className="text-sm font-medium text-gray-600">To:</label>
            <input 
                type="date"
                id="endDate"
                name="endDate"
                value={dateRange.endDate}
                onChange={handleDateChange}
                className="border border-gray-300 rounded-md px-3 py-1.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
          className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Status</option>
          <option value="completed">Completed</option>
          <option value="incomplete">Incomplete</option>
          <option value="missing">Missing</option>
        </select>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
              <th className="p-3">Week #</th>
              <th className="p-3">Date ↓</th>
              <th className="p-3">Status ↓</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={4} className="text-center py-10 border-t border-gray-200">
                  <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-500">Loading...</span>
                  </div>
                </td>
              </tr>
            ) : timesheets.length > 0 ? (
              timesheets.map((ts) => (
                <tr key={ts.id} className="border-t border-gray-200">
                  <td className="p-3 text-gray-600">{ts.week}</td>
                  <td className="p-3 text-gray-800 font-medium">{ts.dateRange}</td>
                  <td className="p-3"><StatusBadge status={ts.status} /></td>
                  <td className="p-3">
                    <TimesheetActions status={ts.status} weekId={ts.week} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-10 text-gray-500 border-t border-gray-200">
                  No timesheets found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="flex justify-between items-center mt-6 text-sm">
        <select className="border border-gray-300 rounded-md p-1.5 text-gray-700">
          <option>{itemsPerPage} per page</option>
        </select>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
            disabled={currentPage === 1} 
            className="text-gray-600 hover:text-blue-600 disabled:text-gray-300"
          >
            Previous
          </button>
          {renderPageNumbers()}
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
            disabled={currentPage === totalPages} 
            className="text-gray-600 hover:text-blue-600 disabled:text-gray-300"
          >
            Next
          </button>
        </div>
      </div>
      
      {/* Footer Section */}
      <footer className="text-center text-gray-500 text-xs mt-8 pt-6 border-t border-gray-200">
        © 2024 tentwenty. All rights reserved.
      </footer>
    </div>
  );
}