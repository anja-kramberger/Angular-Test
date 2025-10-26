import { Employee } from './employee.model';

export interface EmployeeSummary {
  name: string;
  totalTime: number;
}

export function getTimeWorked(start: string, end: string): number {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return (endDate.getTime() - startDate.getTime()) / 1000 / 60 / 60; // hours
}

export function calculateSummary(employees: Employee[]): EmployeeSummary[] {
  const summaryMap = new Map<string, number>();

  employees.forEach(e => {
    const timeWorked = getTimeWorked(e.StarTimeUtc, e.EndTimeUtc);
    const name = e.EmployeeName?.trim() || 'Unknown';

    if (summaryMap.has(name)) {
      summaryMap.set(name, summaryMap.get(name)! + timeWorked);
    } else {
      summaryMap.set(name, timeWorked);
    }
  });

  return Array.from(summaryMap.entries()).map(([name, totalTime]) => ({ name, totalTime }));
}

