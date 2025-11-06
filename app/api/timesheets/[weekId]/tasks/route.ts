import { NextResponse } from 'next/server';
import { mockDetailedTimesheetEntries, mockWeeklyDefinitions } from '@/lib/data';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ weekId: string }> }
) {
  try {
    const { weekId: weekIdParam } = await params;
    const weekId = parseInt(weekIdParam, 10);
    
    if (isNaN(weekId)) {
      return NextResponse.json({ message: 'Invalid week ID' }, { status: 400 });
    }

    // Find the week info to get the actual week ID
    const weekInfo = mockWeeklyDefinitions.find(w => w.week === weekId);
    if (!weekInfo) {
      return NextResponse.json({ message: 'Week not found' }, { status: 404 });
    }

    const body = await request.json();
    const { project, workType, description, hours, date } = body;

    // Validate required fields
    if (!project || !workType || !description || !hours || !date) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // Create new task
    const newTask = {
      id: `t${Date.now()}`, 
      weekId: weekInfo.id, 
      date,
      description,
      hours: parseInt(hours),
      project,
      workType 
    };

    // Add to mock data 
    mockDetailedTimesheetEntries.push(newTask);

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}