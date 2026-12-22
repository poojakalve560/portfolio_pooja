# Hotel Ranking Quality & Booking Funnel Dashboard

An end-to-end analytics demo that examines how hotel result positions relate to clicks and bookings. All generated records are **synthetic** and are not real customer or booking data.

## Dashboard preview

![Hotel Ranking Quality Dashboard Preview](dashboard-preview.svg)

The preview shows the dashboard layout and metrics computed from the generated dataset. Run the app locally for live filters and exports.

## Business questions
- What share of bookings is attributed to each rank position?
- How much of booking volume comes from the top 3, top 5, and top 10 positions?
- How does click-through rate change by rank position?
- How do ranking variants compare across engagement and booking conversion?

## Metrics
- **CTR** = clicks / result impressions
- **Booking conversion rate** = bookings / searches
- **Booking share by position** = bookings at a position / all bookings
- **Cumulative top-K share** = bookings from positions 1..K / all bookings

CTR and booking conversion are different funnel measures.

## Dataset
Run `python generate_data.py` to create:
- `data/searches.csv`: 10,000 synthetic searches.
- `data/result_impressions.csv`: 100,000 synthetic ranked result impressions.

## Run locally
```bash
pip install -r requirements.txt
python generate_data.py
streamlit run app.py
```

## Tools
Python, pandas, NumPy, SQL, Plotly, Streamlit.

## Interpretation and limitations
The data is simulated for learning. Ranking labels are illustrative variants, not production models. This demo assigns at most one booking to a search and attributes it to one clicked result. Position bias and confounding mean these observational comparisons do not establish causal ranking impact.
