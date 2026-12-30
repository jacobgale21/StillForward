# backend/app/ingestion/personal_data.py
import os

from garmin_personal_api import GarminPersonalApiClient, PersonalApiAuthenticator

from app.ingestion.normalizers import normalize_summary, normalize_sleep, normalize_hrv

def get_garmin_client() -> GarminPersonalApiClient:
    api_key = os.environ["GARMIN_API_KEY"]
    with PersonalApiAuthenticator() as authenticator:
        token = authenticator.obtain_token(api_key)
    return GarminPersonalApiClient(token.access_token)

def get_sleep(start_date: str, end_date: str):
    with get_garmin_client() as client:
        payload = client.get_daily_sleep_summaries(start_date, end_date) or []
        return [
            normalize_sleep(day)
            for day in payload
            if day.get("calendarDate")
        ]

def get_steps(start_date: str, end_date: str):
    with get_garmin_client() as client:
        return client.get_daily_steps(start_date, end_date)

def get_summary(start_date: str, end_date: str):
    with get_garmin_client() as client:
        payload = client.get_daily_summaries(start_date, end_date)
        return [normalize_summary(day) for day in payload["data"]]

def get_hrv(start_date: str, end_date: str):
    with get_garmin_client() as client:
        payload = client.get_daily_hrv_summaries(start_date, end_date) or {}
        days = payload.get("hrvSummaries", []) if isinstance(payload, dict) else []
        return [
            normalize_hrv(day)
            for day in days
            if day.get("calendarDate")
        ]