// frontend/api.ts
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

function today(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const getWalkData = async (): Promise<WalkData[]> => {
  const date = today();
  console.log(date);
  const response = await api.get("/api/personal/steps", {
    params: { start_date: date, end_date: date },
  });
  return response.data;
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
