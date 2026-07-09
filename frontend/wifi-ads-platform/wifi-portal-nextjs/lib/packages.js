// Edit prices/durations here — every page that shows packages reads
// from this single source of truth.
// normal isp packages
 export const PACKAGES = [
  {
    id: "hourly",
    title: "Hourly Passes",
    options: [
      {
        id: "30min",
        label: "30 Minutes",
        price: 10,
      },
      {
        id: "1hour",
        label: "1 Hour",
        price: 20,
      },
      {
        id: "3hours",
        label: "3 Hours",
        price: 50,
      },
    ],
  },
  {
    id: "daily",
    title: "Daily Passes",
    options: [
      {
        id: "24hours",
        label: "24 Hours",
        price: 100,
      },
      {
        id: "3days",
        label: "3 Days",
        price: 250,
        popular: true,
      },
      {
        id: "7days",
        label: "7 Days",
        price: 500,
      },
    ],
  },
];

export function getPackage(id) {
  for (const group of PACKAGES) {
    const pkg = group.options.find((option) => option.id === id);
    if (pkg) return pkg;
  }

  return null;
}
