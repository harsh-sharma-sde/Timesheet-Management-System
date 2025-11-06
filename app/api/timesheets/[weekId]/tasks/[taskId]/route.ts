import { NextResponse } from 'next/server';
import { mockDetailedTimesheetEntries } from '@/lib/data';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ weekId: string; taskId: string }> }
) {
  try {
    const { taskId } = await params;
    
    // Find the task index
    const taskIndex = mockDetailedTimesheetEntries.findIndex(task => task.id === taskId);
    
    if (taskIndex === -1) {
      return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    }

    // Remove the task from mock data 
    mockDetailedTimesheetEntries.splice(taskIndex, 1);

    return NextResponse.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ weekId: string; taskId: string }> }
) {
  try {
    const { taskId } = await params;
    const body = await request.json();
    
    // Find the task
    const taskIndex = mockDetailedTimesheetEntries.findIndex(task => task.id === taskId);
    
    if (taskIndex === -1) {
      return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    }

    // Update the task
    mockDetailedTimesheetEntries[taskIndex] = {
      ...mockDetailedTimesheetEntries[taskIndex],
      ...body,
      hours: parseInt(body.hours) || mockDetailedTimesheetEntries[taskIndex].hours
    };

    return NextResponse.json(mockDetailedTimesheetEntries[taskIndex]);
  } catch (error) {
    console.error('Error updating task:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}