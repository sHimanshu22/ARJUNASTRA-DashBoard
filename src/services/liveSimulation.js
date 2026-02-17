import { calculateAQI } from "../modules/aqi/aqiCalculator";
import { getAQICategory } from "../modules/aqi/categoryResolver";

const vary = (value, percent = 0.08) => {
  const change = value * percent * (Math.random() * 2 - 1);
  return Math.max(1, value + change);
};

// rare pollution spike
const spike = (value) => {
  const multiplier = 1.6 + Math.random() * 1.4; // 1.6x–3x jump
  return value * multiplier;
};

export const simulateNextFrame = (records) => {
  // 12% chance of pollution event
  const eventIndex =
    Math.random() < 0.12 ? Math.floor(Math.random() * records.length) : -1;

  return records.map((r, i) => {
    let updated = {
      ...r,
      pm25: vary(r.pm25),
      pm10: vary(r.pm10),
      no2: vary(r.no2),
      so2: vary(r.so2),
      co: vary(r.co),
      nh3: vary(r.nh3),
      voc: vary(r.voc),
      timestamp: new Date(),
    };

    // apply spike to one location
    if (i === eventIndex) {
      updated.pm25 = spike(updated.pm25);
      updated.pm10 = spike(updated.pm10);
    }

    const result = calculateAQI(updated);
    const category = getAQICategory(result?.aqi);

    return {
      ...updated,
      aqi: result?.aqi,
      dominant: result?.dominant,
      category,
    };
  });
};
