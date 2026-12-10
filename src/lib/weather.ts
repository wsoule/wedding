import "server-only";
import { site } from "@/content/site";

export type Weather = {
  kind: "forecast" | "typical";
  high: number;
  low: number;
  rain: number | null; // chance of rain, percent
  sky: "sun" | "partly" | "cloud" | "rain" | "storm";
  label: string;
  sunset: string;
};

// What late May usually looks like around Lake Isabella (Mount Pleasant
// averages). Shown until a real forecast exists, about two weeks out.
const typical: Weather = { kind: "typical", high: 72, low: 49, rain: null, sky: "partly", label: "Usually mild and sunny", sunset: "9:10 PM" };

const FORECAST_DAYS = 15;
const TTL_MS = 60 * 60 * 1000;
let cached: { at: number; value: Weather } | null = null;

function sky(code: number): Pick<Weather, "sky" | "label"> {
  if (code === 0) return { sky: "sun", label: "Clear skies" };
  if (code <= 2) return { sky: "partly", label: "Partly cloudy" };
  if (code === 3 || code === 45 || code === 48) return { sky: "cloud", label: "Cloudy" };
  if (code >= 95) return { sky: "storm", label: "Thunderstorms" };
  return { sky: "rain", label: "Showers" };
}

export async function getWeather(now = new Date()): Promise<Weather> {
  const daysOut = (new Date(site.ceremonyStart).getTime() - now.getTime()) / 86_400_000;
  if (daysOut > FORECAST_DAYS || daysOut < -1) return typical;
  if (cached && now.getTime() - cached.at < TTL_MS) return cached.value;

  const params = new URLSearchParams({
    latitude: String(site.venue.lat),
    longitude: String(site.venue.lon),
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset",
    temperature_unit: "fahrenheit",
    timezone: "America/Detroit",
    start_date: site.date,
    end_date: site.date,
  });
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal: AbortSignal.timeout(3000), cache: "no-store" });
    if (!res.ok) return typical;
    const d = (await res.json()).daily;
    const sunset = new Date(`${d.sunset[0]}:00-04:00`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Detroit" });
    const value: Weather = {
      kind: "forecast",
      high: Math.round(d.temperature_2m_max[0]),
      low: Math.round(d.temperature_2m_min[0]),
      rain: d.precipitation_probability_max[0] ?? null,
      ...sky(d.weather_code[0]),
      sunset,
    };
    cached = { at: now.getTime(), value };
    return value;
  } catch {
    return typical;
  }
}
