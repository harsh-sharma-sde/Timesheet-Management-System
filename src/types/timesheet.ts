export interface Timesheet {
  id: string;
  date: string;
  project: string;
  hours: string;
  status: "Draft" | "Submitted" | "Approved" | "Rejected";
  user: string;
}

export interface Task {
  id: string;
  weekId: number;
  date: string;
  description: string;
  hours: number;
  project: string;
  workType?: string;
}

export interface TimesheetDetail {
  id: number;
  week: number;
  dateRange: string;
  startDate: string;
  endDate: string;
  totalHours: number;
  tasksByDate: Record<string, Task[]>;
}