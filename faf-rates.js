/* BWT FAF rate schedule - the ONE place to edit when the rates change.
   Used by the cartage quote page and by the delivery form's Whey distance script.
   Each line: round-trip km up to (and including) "max" -> "rate" in dollars.
   "extra: true" marks bands that are not on the printed schedule (the quote page shows a warning for them). */
window.BWT_FAF_SCHEDULE_NOTE = 'Rates per the Rural Water Delivery cartage schedule dated 4 Dec 2026.';

window.BWT_FAF_BANDS = [
    { max: 10,  rate: 2.91 },
    { max: 20,  rate: 5.82 },
    { max: 30,  rate: 8.73 },
    { max: 40,  rate: 11.64 },
    { max: 50,  rate: 14.55 },
    { max: 60,  rate: 17.46 },
    { max: 70,  rate: 20.37 },
    { max: 80,  rate: 23.28 },
    { max: 90,  rate: 26.19 },
    { max: 100, rate: 29.10 },
    // Over 100 km round trip: priced at the 100 km rate plus $2.91 per extra 10 km
    { max: 110, rate: 32.01, extra: true },
    { max: 120, rate: 34.92, extra: true },
    { max: 130, rate: 37.83, extra: true },
    { max: 140, rate: 40.74, extra: true },
    { max: 150, rate: 43.65, extra: true }
];

// Look up the rate for a round-trip distance. Returns the rate in dollars, or null if outside the schedule.
window.BWT_fafRate = function (roundTripKm) {
    const bands = window.BWT_FAF_BANDS;
    for (let i = 0; i < bands.length; i++) {
        if (roundTripKm <= bands[i].max) return bands[i].rate;
    }
    return null;
};
