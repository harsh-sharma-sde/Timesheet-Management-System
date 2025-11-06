"use client";

import { useEffect, useState } from "react";
import TimesheetTable from "./TimesheetTable";

interface TimesheetTableWrapperProps {
  userEmail: string;
}

export default function TimesheetTableWrapper({ userEmail }: TimesheetTableWrapperProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Your Timesheets</h1>
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return <TimesheetTable userEmail={userEmail} />;
}