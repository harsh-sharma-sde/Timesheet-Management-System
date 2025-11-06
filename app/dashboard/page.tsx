import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import TimesheetTableWrapper from "./components/TimesheetTableWrapper";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/");

  return (
    // This provides the light gray background for the entire page
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header Section - Matches the "ticktock" and "Admin User" header */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">ticktock</div>
        <div className="flex items-center gap-2 text-gray-700">
          <span>{session.user?.name || "Admin User"}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="p-4 md:p-8">
        <TimesheetTableWrapper userEmail={session.user?.email || ""} />
      </main>
      
      {/* Standalone N Logo - position it at the bottom left */}
      <div className="fixed bottom-4 left-4 z-10">
          <div className="w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded-full font-bold text-xl">
              N
          </div>
      </div>
    </div>
  );
}