import { notFound } from 'next/navigation';
import { TimesheetDetailClient } from '@/components/timesheet/TimesheetDetailClient';
import { AppHeader } from '@/components/layout/AppHeader';
import { TimesheetDetail } from '@/types/timesheet';
import { getDatesInRange } from '@/lib/utils';



/**
 * A server-side function to fetch the detailed timesheet data for a specific week.
 */
async function getTimesheetData(weekId: string): Promise<TimesheetDetail | null> {
    if (!process.env.NEXT_PUBLIC_APP_URL) {
        console.error("FATAL ERROR: NEXT_PUBLIC_APP_URL is not set.");
        return null;
    }
    if (!weekId || weekId === 'undefined' || typeof weekId !== 'string') {
        console.error(`[getTimesheetData] Aborting fetch: weekId is invalid. Received: ${weekId}`);
        return null;
    }

    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/timesheets/${weekId}`;
        const res = await fetch(apiUrl, { cache: 'no-store' });

        if (!res.ok) {
            const errorBody = await res.text();
            console.error(`[API Error] Failed to fetch week ${weekId}: ${res.status} ${res.statusText}`, { errorBody });
            return null;
        }
        
        // --- ADDED SAFEGUARD ---
        // Try to parse JSON and catch errors if the response is not valid JSON
        const jsonData = await res.json();
        return jsonData;

    } catch (error) {
        if (error instanceof SyntaxError) {
            console.error(`[JSON Parse Error] Failed to parse response from API for week ${weekId}. The API might have returned HTML (like an error page) instead of JSON.`, error);
        } else {
            console.error(`[Network Error] Failed to fetch week ${weekId}:`, error);
        }
        return null;
    }
}


/**
 * The main page component for the timesheet detail view.
 */
export default async function TimesheetDetailPage({ params }: { params: Promise<{ weekId: string }> }) {
    
    const { weekId } = await params;
    
    console.log(`[TimesheetDetailPage] Received weekId: ${weekId}`);

    // --- ADDED SAFEGUARD ---
    // Add a try...catch block around the data fetching call itself
    // to isolate any errors that might be happening here.
    let data: TimesheetDetail | null = null;
    try {
        console.log(`[TimesheetDetailPage] Attempting to fetch data for weekId: ${weekId}`);
        data = await getTimesheetData(weekId);
        console.log(`[TimesheetDetailPage] Data fetched:`, data);
    } catch (error) {
        console.error(`[Page Level Error] A critical error occurred while fetching data for weekId: ${weekId}`, error);
    }

    if (!data) {
        // Use notFound() to render the standard 404 page.
        notFound();
    }
    
    // If we reach here, data is valid.
    const allDatesInWeek = getDatesInRange(data.startDate, data.endDate);

    return (
        <div className="min-h-screen bg-gray-50">
            <AppHeader />
            <div className="p-6">
                <TimesheetDetailClient weekId={weekId} initialData={data} allDatesInWeek={allDatesInWeek} />
            </div>
        </div>
    );
}