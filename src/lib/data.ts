export const mockWeeklyDefinitions = [
  { id: 1, week: 1, dateRange: '1 - 5 January, 2024', startDate: '2024-01-01', endDate: '2024-01-05' },
  { id: 2, week: 2, dateRange: '8 - 12 January, 2024', startDate: '2024-01-08', endDate: '2024-01-12' },
  { id: 3, week: 3, dateRange: '15 - 19 January, 2024', startDate: '2024-01-15', endDate: '2024-01-19' },
  { id: 4, week: 4, dateRange: '22 - 26 January, 2024', startDate: '2024-01-22', endDate: '2024-01-26' },
  { id: 5, week: 5, dateRange: '28 January - 1 February, 2024', startDate: '2024-01-28', endDate: '2024-02-01' },
  { id: 6, week: 6, dateRange: '5 - 9 February, 2024', startDate: '2024-02-05', endDate: '2024-02-09' },
  { id: 7, week: 7, dateRange: '12 - 16 February, 2024', startDate: '2024-02-12', endDate: '2024-02-16' },
  { id: 8, week: 8, dateRange: '19 - 23 February, 2024', startDate: '2024-02-19', endDate: '2024-02-23' },
  { id: 9, week: 9, dateRange: '26 February - 1 March, 2024', startDate: '2024-02-26', endDate: '2024-03-01' },
  { id: 10, week: 10, dateRange: '4 - 8 March, 2024', startDate: '2024-03-04', endDate: '2024-03-08' },
];

export const mockTimesheetEntries = [
  // Week 1: 40 hours = Completed
  { weekId: 1, hours: 8 }, { weekId: 1, hours: 8 }, { weekId: 1, hours: 8 }, { weekId: 1, hours: 8 }, { weekId: 1, hours: 8 },
  // Week 2: 40 hours = Completed
  { weekId: 2, hours: 8 }, { weekId: 2, hours: 8 }, { weekId: 2, hours: 8 }, { weekId: 2, hours: 8 }, { weekId: 2, hours: 8 },
  // Week 3: 32 hours = Incomplete
  { weekId: 3, hours: 8 }, { weekId: 3, hours: 8 }, { weekId: 3, hours: 8 }, { weekId: 3, hours: 8 },
  // Week 4: No entries = Missing (This will be the default)
  // Week 5: 40 hours = Completed
  { weekId: 5, hours: 10 }, { weekId: 5, hours: 10 }, { weekId: 5, hours: 10 }, { weekId: 5, hours: 10 },
  // Week 6: 40 hours = Completed
  { weekId: 6, hours: 40 },
  // Week 7: 10 hours = Incomplete
  { weekId: 7, hours: 10 },
  // Week 8: 40 hours = Completed
  { weekId: 8, hours: 8 }, { weekId: 8, hours: 8 }, { weekId: 8, hours: 8 }, { weekId: 8, hours: 8 }, { weekId: 8, hours: 8 },
  // Week 9: No entries = Missing
  // Week 10: 40 hours = Completed
  { weekId: 10, hours: 40 },
];

export const mockDetailedTimesheetEntries = [
  // Jan 22
  { id: 't101', weekId: 4, date: '2024-01-22', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  { id: 't102', weekId: 4, date: '2024-01-22', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  // Jan 23
  { id: 't201', weekId: 4, date: '2024-01-23', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  { id: 't202', weekId: 4, date: '2024-01-23', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  { id: 't203', weekId: 4, date: '2024-01-23', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  // Jan 24
  { id: 't301', weekId: 4, date: '2024-01-24', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  { id: 't302', weekId: 4, date: '2024-01-24', description: 'Homepage Development', hours: 4, project: 'Project Name', workType: 'Feature Development' },
  { id: 't303', weekId: 4, date: '2024-01-24', description: 'Homepage Development', hours: 2, project: 'Project Name', workType: 'Feature Development' },
  // Jan 25 and 26 have no tasks yet.
];