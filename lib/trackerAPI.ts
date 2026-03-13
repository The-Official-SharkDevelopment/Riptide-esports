const BASE_URL = "https://public-api.tracker.gg/v2";

async function fetchTracker(path: string, username: string) {
  const apiKey = process.env.TRACKER_API_KEY;
  if (!apiKey) {
    console.warn("TRACKER_API_KEY is not set. Tracker Network requests will be skipped.");
    return null;
  }

  const url = `${BASE_URL}/${path}/${encodeURIComponent(username)}`;

  const res = await fetch(url, {
    headers: {
      "TRN-Api-Key": apiKey,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("Tracker API error", res.status, await res.text());
    return null;
  }

  return res.json();
}

export async function getValorantStats(username: string) {
  // Note: Actual Tracker endpoints and platform params should be configured here.
  return fetchTracker("valorant/standard/profile/riot", username);
}

export async function getFortniteStats(username: string) {
  return fetchTracker("fortnite/standard/profile/epic", username);
}

export async function getCODStats(username: string) {
  return fetchTracker("cod/vanguard/standard/profile/atvi", username);
}

