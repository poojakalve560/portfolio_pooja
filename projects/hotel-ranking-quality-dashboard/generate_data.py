from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DATA.mkdir(exist_ok=True)
rng = np.random.default_rng(42)

models = ["baseline", "relevance_v2", "business_rules"]
devices = ["mobile", "desktop", "tablet"]
channels = ["organic", "paid", "email", "direct"]
destinations = ["Mumbai", "Delhi", "Goa", "Bengaluru", "Jaipur", "Indore", "Pune", "Hyderabad"]
dates = pd.date_range("2026-01-01", periods=90, freq="D")

search_rows, impression_rows = [], []
for i in range(10_000):
    search_id = f"S{i + 1:06d}"
    model = models[i % len(models)]
    device = rng.choice(devices, p=[0.62, 0.32, 0.06])
    channel = rng.choice(channels, p=[0.55, 0.22, 0.08, 0.15])
    date = dates[rng.integers(0, len(dates))]
    search_rows.append((search_id, date.date().isoformat(), model, device, channel,
                        rng.choice(destinations)))

    booking_assigned = False
    model_lift = {"baseline": 0.0, "relevance_v2": 0.035, "business_rules": 0.015}[model]
    booking_rate = {"baseline": 0.075, "relevance_v2": 0.095, "business_rules": 0.085}[model]

    for position in range(1, 11):
        click_probability = min(0.95, 0.34 / (position ** 0.72) + model_lift)
        clicked = int(rng.random() < click_probability)
        booked = 0
        if clicked and not booking_assigned and rng.random() < booking_rate:
            booked = 1
            booking_assigned = True

        impression_rows.append((
            search_id, f"H{rng.integers(1, 1501):04d}", position, model,
            device, channel, date.date().isoformat(), clicked, booked
        ))

searches = pd.DataFrame(search_rows, columns=[
    "search_id", "search_date", "ranking_model", "device", "channel", "destination"
])
impressions = pd.DataFrame(impression_rows, columns=[
    "search_id", "hotel_id", "rank_position", "ranking_model", "device",
    "channel", "event_date", "clicked", "booked"
])

searches.to_csv(DATA / "searches.csv", index=False)
impressions.to_csv(DATA / "result_impressions.csv", index=False)
print(f"Created {len(searches):,} searches and {len(impressions):,} result impressions in {DATA}")
