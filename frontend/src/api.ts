import axios from "axios";
import { cached, clearCache } from "./cache";
const api = axios.create({
  baseURL: "",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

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

export interface HRVSummary {
  calendarDate: string;
  hrvValue: number | null;
  feedback: string | null;
}
export interface PersonalOverview {
  summary: DailySummary[];
  sleep: SleepSummary[];
  hrv: HRVSummary[];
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

export interface UserRead {
  id: string;
  email: string;
  display_name: string | null;
  email_verified: boolean;
  created_at: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export async function login(payload: LoginPayload): Promise<UserRead> {
  const response = await api.post("/api/auth/login", payload);
  return response.data;
}

export async function register(
  payload: LoginPayload & { display_name?: string },
): Promise<UserRead> {
  const response = await api.post("/api/auth/register", payload);
  return response.data;
}

export async function logout(): Promise<void> {
  await api.post("/api/auth/logout");
  clearCache();
}

export async function getMe(): Promise<UserRead | null> {
  try {
    const response = await api.get("/api/auth/me");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
}

export interface SymptomCreate {
  symptom_date: string;
  symptom: string;
  severity: number;
  daily_function: number;
  note?: string | null;
}

export interface Symptom {
  id: string;
  logged_on: string;
  symptom: string;
  severity: number;
  daily_function: number;
  note: string | null;
}

export async function createSymptom(payload: SymptomCreate): Promise<Symptom> {
  return cached(`symptom:${payload.symptom_date}`, async () => {
    const response = await api.post("/api/symptoms/create", payload);
    return response.data;
  });
}

export async function getSymptoms(): Promise<Symptom[]> {
  return cached(`symptoms`, async () => {
    const response = await api.get("/api/symptoms/get");
    return response.data;
  });
}

export async function getSymptomByDate(date: string): Promise<Symptom[]> {
  return cached(`symptom:${date}`, async () => {
    const response = await api.get("/api/symptoms/get_by_date", {
      params: { date },
    });
    return response.data;
  });
}

export async function updateSymptom(symptom: Symptom): Promise<Symptom> {
  return cached(`symptom:${symptom.id}`, async () => {
    const response = await api.put("/api/symptoms/update", symptom);
    return response.data;
  });
}
export default api;
