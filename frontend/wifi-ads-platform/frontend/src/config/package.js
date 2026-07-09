// Package catalog for the "Buy a package" journey.
// ids must match the switch cases in PaymentService.initiatePayment
// on the backend (case-insensitive): 1hr, 2hr, 3hr, 6hr, 1day, 7day, 30day.

export const PACKAGE_CATEGORIES = [
  {
    id: "hourly",
    label: "Hourly",
    description: "Quick top-ups for short browsing sessions.",
    options: [
      { id: "1hr", label: "1 Hour", priceKES: 10 },
      { id: "2hr", label: "2 Hours", priceKES: 20 },
      { id: "3hr", label: "3 Hours", priceKES: 30 },
      { id: "6hr", label: "6 Hours", priceKES: 50 },
    ],
  },
  {
    id: "daily",
    label: "Daily",
    description: "Best value for a full day or longer online.",
    options: [
      { id: "1day", label: "24 Hours", priceKES: 100 },
      { id: "3day", label: "3 Days", priceKES: 250 },
      { id: "7day", label: "7 Days", priceKES: 500 },
    ],
  },
];
