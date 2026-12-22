-- Booking share by result position
SELECT
    rank_position,
    SUM(booked) AS bookings,
    1.0 * SUM(booked) / NULLIF(SUM(SUM(booked)) OVER (), 0) AS booking_share
FROM result_impressions
GROUP BY rank_position
ORDER BY rank_position;

-- Cumulative top-K booking share
WITH position_bookings AS (
    SELECT rank_position, SUM(booked) AS bookings
    FROM result_impressions
    GROUP BY rank_position
)
SELECT
    rank_position,
    SUM(bookings) OVER (ORDER BY rank_position) * 1.0
      / NULLIF(SUM(bookings) OVER (), 0) AS cumulative_booking_share
FROM position_bookings
ORDER BY rank_position;

-- CTR by ranking variant: clicks / result impressions
SELECT
    ranking_model,
    SUM(clicked) * 1.0 / NULLIF(COUNT(*), 0) AS ctr
FROM result_impressions
GROUP BY ranking_model;
