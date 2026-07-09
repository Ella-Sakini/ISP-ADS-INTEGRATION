export const STORAGE_KEYS = {
  SESSION: "zuree_session",
  REFERRAL: "zuree_referral",
  REWARD: "zuree_reward",
};

export const STEP_LABELS = {
  SELECT_WIFI: "STEP 1 · SELECT WI-FI",
  VERIFY_ACCESS: "STEP 2 · VERIFY ACCESS",
  SPONSORED_AD: "STEP 3 · SPONSORED ADVERT",
  ACCESS_GRANTED: "STEP 4 · ACCESS GRANTED",
};

export const NETWORKS = [
  { id: "zuree_home", name: "Zuree_Fibre_Home", status: "Captive portal available", secured: false },
  { id: "neighbour", name: "Neighbour_WiFi", status: "Secured", secured: true },
];
