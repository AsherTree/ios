export enum AppTab {
  DASHBOARD = 'dashboard',
  PLAN = 'plan',
  TUTOR = 'tutor',
  INTERVIEW = 'interview',
  SETTINGS = 'settings'
}

export type Language = 'zh' | 'en';

export interface DailyTask {
  id: string; // unique id e.g., "w1-d1"
  day: string; // "Monday"
  date: string; // "11.10"
  topic: string;
  detail: string;
  resource: string;
  output: string;
  hours: number;
}

export interface WeeklyPlan {
  id: string;
  title: string;
  dateRange: string;
  tasks: DailyTask[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}