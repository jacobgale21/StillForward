import axios from "axios";
import { cached } from "./cache";
const api = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json",
  },
});

export interface WalkData {
  calendarDate: string;
  totalSteps: number;
  stepGoal?: number;
  totalDistance?: number;
}

export interface DailySummary {
  calendarDate: string;
  steps: number | null;
  distanceMeters: number | null;
  restingHeartRate: number | null;
  avgStress: number | null;
  bodyBattery: number | null;
  avgRespiration: number | null;
}

export interface SleepSummary {
  calendarDate: string;
  sleepSeconds: number | null;
  deepSleepSeconds: number | null;
  lightSleepSeconds: number | null;
  remSleepSeconds: number | null;
  unmeasurableSleepSeconds: number | null;
  awakeCount: number | null;
  avgSleepStress: number | null;
  overallSleepQuality: number | null;
}

export interface PersonalOverview {
  summary: DailySummary[];
  sleep: SleepSummary[];
}

export function todayLocal(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function daysAgoLocal(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getSteps(
  startDate: string,
  endDate: string,
): Promise<WalkData[]> {
  return cached(`steps:${startDate}:${endDate}`, async () => {
    const response = await api.get("/api/personal/steps", {
      params: { start_date: startDate, end_date: endDate },
    });
    return response.data;
  });
}

export async function getSummary(
  startDate: string,
  endDate: string,
): Promise<PersonalOverview> {
  return cached(`summary:${startDate}:${endDate}`, async () => {
    const response = await api.get("/api/personal/summary", {
      params: { start_date: startDate, end_date: endDate },
    });
    return response.data;
  });
}

export const getWalkData = async (): Promise<WalkData[]> => {
  const date = todayLocal();
  return getSteps(date, date);
};

export default api;
