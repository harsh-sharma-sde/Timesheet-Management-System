
import { NextResponse } from 'next/server';
import { mockWeeklyDefinitions, mockTimesheetEntries } from '@/lib/data';

// Helper function to determine status based on total hours
const getStatusFromHours = (hours: number): string => {
  if (hours === 0) return 'missing';
  if (hours >= 40) return 'completed';
  return 'incomplete';
};

export async function GET(request: Request) {
  try {
    // Aggregate Hours per Week 
    const hoursPerWeek = new Map<number, number>();
    for (const entry of mockTimesheetEntries) {
      const currentHours = hoursPerWeek.get(entry.weekId) || 0;
      hoursPerWeek.set(entry.weekId, currentHours + entry.hours);
    }

    // Generate Full Weekly Timesheet Data with Dynamic Statuses 
    let processedTimesheets = mockWeeklyDefinitions.map(week => {
      const totalHours = hoursPerWeek.get(week.id) || 0;
      return {
        ...week,
        status: getStatusFromHours(totalHours),
      };
    });

    // Filter Data Based on Query Parameters 
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status')?.toLowerCase();
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    // Apply Date Range Filter
    if (startDate && endDate) {
      processedTimesheets = processedTimesheets.filter(week => {
        // Include the week if its range overlaps with the selected filter range
        return week.startDate <= endDate && week.endDate >= startDate;
      });
    }

    // Apply Status Filter
    if (status && status !== 'all') {
      processedTimesheets = processedTimesheets.filter(
        (timesheet) => timesheet.status.toLowerCase() === status
      );
    }

    // Apply Pagination 
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '5', 10);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedData = processedTimesheets.slice(startIndex, endIndex);

    const totalItems = processedTimesheets.length;
    const totalPages = Math.ceil(totalItems / limit);

    // Return Response
    return NextResponse.json({
      data: paginatedData,
      currentPage: page,
      totalPages: totalPages,
      totalItems: totalItems,
    });
  } catch (error) {
    return NextResponse.json({ message: 'An error occurred' }, { status: 500 });
  }
}