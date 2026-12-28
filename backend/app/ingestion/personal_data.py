# backend/app/ingestion/personal_data.py
import os

from garmin_personal_api import GarminPersonalApiClient, PersonalApiAuthenticator


def get_garmin_client() -> GarminPersonalApiClient:
    api_key = os.environ["GARMIN_API_KEY"]
    with PersonalApiAuthenticator() as authenticator:
        token = authenticator.obtain_token(api_key)
    return GarminPersonalApiClient(token.access_token)


def get_sleep(start_date: str, end_date: str):
    with get_garmin_client() as client:
        return client.get_daily_sleep_summaries(start_date, end_date)


def get_steps(start_date: str, end_date: str):
    with get_garmin_client() as client:
        return client.get_daily_steps(start_date, end_date)

def get_summary(start_date: str, end_date: str):
    with get_garmin_client() as client:
        return client.get_daily_summaries(start_date, end_date)