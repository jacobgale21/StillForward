from schemas import DailySummary, SleepSummary, HRVSummary

def get_path(record: dict, path: str):
    current = record
    for part in path.split("."):
        if not isinstance(current, dict) or part not in current:
            return None
        current = current[part]
    return current

def normalize_summary(day: dict) -> DailySummary:
    return DailySummary(
        calendarDate=day.get("calendarDate"),
        steps=get_path(day, "movement.steps.value"),
        distanceMeters=get_path(day, "movement.steps.distanceInMeters"),
        restingHeartRate=get_path(day, "heartRate.restingValue"),
        avgStress=get_path(day, "stress.avgLevel"),
        bodyBattery=get_path(day, "bodyBattery.latestValue"),
        avgRespiration=get_path(day, "respiration.avgValue"),
    )

def normalize_sleep(day: dict) -> SleepSummary:
    return SleepSummary(
        calendarDate=day.get("calendarDate"),
        sleepSeconds=day.get("sleepTimeSeconds"),
        deepSleepSeconds=day.get("deepSleepSeconds"),
        lightSleepSeconds=day.get("lightSleepSeconds"),
        remSleepSeconds=day.get("remSleepSeconds"),
        unmeasurableSleepSeconds=day.get("unmeasurableSleepSeconds"),
        awakeCount=day.get("awakeCount"),
        avgSleepStress=day.get("avgSleepStress"),
        overallSleepQuality=get_path(day, "sleepScores.overall.value"),
    )

def normalize_hrv(day: dict) -> HRVSummary:
    return HRVSummary(
        calendarDate=day.get("calendarDate"),
        hrvValue=day.get("lastNightAvg"),
        feedback=day.get("feedbackPhrase"),
    )