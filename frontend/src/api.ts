import axios from "axios";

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
  const response = await api.get("/api/personal/steps", {
    params: { start_date: startDate, end_date: endDate },
  });
  return response.data;
}

export const getWalkData = async (): Promise<WalkData[]> => {
  const date = todayLocal();
  return getSteps(date, date);
};

export interface SleepData {
  calendarDate: string;
  sleepTimeSeconds: number;
  sleepStartTimestampGMT: number;
  sleepEndTimestampGMT: number;
  sleepStartTimestampLocal: number;
  sleepEndTimestampLocal: number;
  deepSleepSeconds: number;
  lightSleepSeconds: number;
  remSleepSeconds: number;
  awakeSeconds: number;
  napTimeSeconds: number;
  unMeasuredSleepSeconds: number;
  avgSleepStress: number;
}

export default api;
