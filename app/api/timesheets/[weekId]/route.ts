import { NextResponse } from 'next/server';
import { mockWeeklyDefinitions, mockDetailedTimesheetEntries } from '@/lib/data';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ weekId: string }> }
) {
  try {
    const { weekId: weekIdParam } = await params;
    console.log(`[API] Received weekId param: ${weekIdParam}`);
    const weekId = parseInt(weekIdParam, 10);
    console.log(`[API] Parsed weekId: ${weekId}`);
    
    if (isNaN(weekId)) {
      console.log(`[API] Invalid weekId: ${weekIdParam}`);
      return NextResponse.json({ message: 'Invalid week ID' }, { status: 400 });
    }

    // 1. Find the basic week information by week number
    console.log(`[API] Looking for week with week number: ${weekId}`);
    const weekInfo = mockWeeklyDefinitions.find(w => w.week === weekId);
    console.log(`[API] Found weekInfo:`, weekInfo);
    
    if (!weekInfo) {
      console.log(`[API] Week not found for weekId: ${weekId}`);
      return NextResponse.json({ message: 'Week not found' }, { status: 404 });
    }

    // 2. Filter all entries for this specific week using the actual ID
    const entriesForWeek = mockDetailedTimesheetEntries.filter(
      entry => entry.weekId === weekInfo.id
    );

    // 3. Calculate total hours
    const totalHours = entriesForWeek.reduce((sum, entry) => sum + entry.hours, 0);

    // 4. Group entries by date
    const tasksByDate = entriesForWeek.reduce((acc, entry) => {
      const date = entry.date;
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(entry);
      return acc;
    }, {} as Record<string, typeof entriesForWeek>);

    // 5. Return the combined data
    return NextResponse.json({
      ...weekInfo,
      totalHours,
      tasksByDate,
    });
  } catch (error) {
    return NextResponse.json({ message: 'An error occurred' }, { status: 500 });
  }
}