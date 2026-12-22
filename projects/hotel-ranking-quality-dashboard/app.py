from pathlib import Path
import streamlit as st
import pandas as pd
import plotly.express as px

st.set_page_config(page_title="Hotel Ranking Quality", layout="wide")
st.title("Hotel Ranking Quality & Booking Funnel")
st.caption("Synthetic portfolio dataset — not real customer or production booking data.")

data_dir = Path(__file__).resolve().parent / "data"
search_path = data_dir / "searches.csv"
impression_path = data_dir / "result_impressions.csv"

if not search_path.exists() or not impression_path.exists():
    st.warning("Sample data is missing. Run: python generate_data.py")
    st.stop()

searches = pd.read_csv(search_path, parse_dates=["search_date"])
impressions = pd.read_csv(impression_path, parse_dates=["event_date"])

st.sidebar.header("Dashboard filters")
models = st.sidebar.multiselect("Ranking model", sorted(impressions.ranking_model.unique()),
                                default=sorted(impressions.ranking_model.unique()))
devices = st.sidebar.multiselect("Device", sorted(impressions.device.unique()),
                                 default=sorted(impressions.device.unique()))
channels = st.sidebar.multiselect("Channel", sorted(impressions.channel.unique()),
                                  default=sorted(impressions.channel.unique()))

date_min = searches.search_date.min().date()
date_max = searches.search_date.max().date()
date_range = st.sidebar.date_input("Search date range", (date_min, date_max))
if isinstance(date_range, tuple) and len(date_range) == 2:
    start_date, end_date = date_range
else:
    start_date, end_date = date_min, date_max

filtered_searches = searches[
    searches.ranking_model.isin(models) &
    searches.device.isin(devices) &
    searches.channel.isin(channels) &
    searches.search_date.dt.date.between(start_date, end_date)
]
filtered = impressions[
    impressions.ranking_model.isin(models) &
    impressions.device.isin(devices) &
    impressions.channel.isin(channels) &
    impressions.event_date.dt.date.between(start_date, end_date)
]

search_count = filtered_searches.search_id.nunique()
impression_count = len(filtered)
click_count = int(filtered.clicked.sum())
booking_count = int(filtered.booked.sum())
ctr = click_count / impression_count if impression_count else 0
booking_conversion = booking_count / search_count if search_count else 0

a, b, c, d = st.columns(4)
a.metric("Searches", f"{search_count:,}")
b.metric("Result impressions", f"{impression_count:,}")
c.metric("CTR", f"{ctr:.2%}", help="Clicks divided by result impressions")
d.metric("Booking conversion", f"{booking_conversion:.2%}", help="Bookings divided by searches")

st.subheader("Booking contribution by rank")
rank = filtered.groupby("rank_position", as_index=False).agg(
    bookings=("booked", "sum"), clicks=("clicked", "sum"),
    impressions=("search_id", "size")
)
total_bookings = rank.bookings.sum()
rank["booking_share"] = rank.bookings / total_bookings if total_bookings else 0
rank["cumulative_booking_share"] = rank.booking_share.cumsum()
rank["ctr"] = rank.clicks / rank.impressions.replace(0, pd.NA)

left, right = st.columns(2)
with left:
    st.plotly_chart(px.bar(rank, x="rank_position", y="booking_share",
        labels={"rank_position": "Rank position", "booking_share": "Share of bookings"},
        title="Share of bookings by position"), use_container_width=True)
with right:
    st.plotly_chart(px.line(rank, x="rank_position", y="cumulative_booking_share",
        markers=True, labels={"rank_position": "Top-K position", "cumulative_booking_share": "Cumulative share"},
        title="Cumulative top-K booking share"), use_container_width=True)

st.plotly_chart(px.line(rank, x="rank_position", y="ctr", markers=True,
    labels={"rank_position": "Rank position", "ctr": "CTR"},
    title="Click-through rate by position"), use_container_width=True)

st.subheader("Ranking variant comparison")
summary = filtered.groupby("ranking_model").agg(
    impressions=("search_id", "size"), clicks=("clicked", "sum"),
    bookings=("booked", "sum")
).reset_index()
search_summary = filtered_searches.groupby("ranking_model").search_id.nunique().rename("searches").reset_index()
summary = summary.merge(search_summary, on="ranking_model", how="left")
summary["CTR"] = summary.clicks / summary.impressions
summary["Booking conversion"] = summary.bookings / summary.searches
st.dataframe(summary, hide_index=True, use_container_width=True)

st.download_button("Download filtered impressions", filtered.to_csv(index=False).encode(),
                   "filtered_hotel_impressions.csv", "text/csv")
st.caption("Interpretation caution: position bias and confounding prevent causal conclusions from this simulated observational data.")
