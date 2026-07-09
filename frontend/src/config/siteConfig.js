export const siteConfig = {
  brandName: "Zuree Fibre",
  poweredBy: "Powered By Zuree Kenya",
  tagline: "Watch ads to get free internet.",
  description:
    "Free daily internet access for inactive fibre customers, powered by sponsored brand experiences.",
  sessionHours: 24,
  adDurationSeconds: 15,
  steps: [
    { id: 1, label: "Select Wi-Fi", path: "/" },
    { id: 2, label: "Verify Access", path: "/payment" },
    { id: 3, label: "Sponsored Advert", path: "/ads" },
    { id: 4, label: "Access Granted", path: "/success" },
  ],
  colors: {
    navy: "#0B1B22",
    navyLight: "#123B33",
    teal: "#14B8A6",
    blue: "#2563EB",
    green: "#16A34A",
  },
};

export default siteConfig;
