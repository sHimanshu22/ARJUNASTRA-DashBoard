import { AQI_BREAKPOINTS } from "../../core/constants/aqiBreakpoints";

/* Linear interpolation formula */
const calculateSubIndex = (Cp, [BP_L, BP_H, I_L, I_H]) => {
  return ((I_H - I_L) / (BP_H - BP_L)) * (Cp - BP_L) + I_L;
};

export const calculateAQI = (record) => {
  let maxAQI = -1;
  let dominant = null;

  for (const pollutant in AQI_BREAKPOINTS) {
    const value = record[pollutant];
    if (value == null || isNaN(value)) continue;

    const range = AQI_BREAKPOINTS[pollutant].find(
      ([BP_L, BP_H]) => value >= BP_L && value <= BP_H
    );

    if (!range) continue;

    const subIndex = calculateSubIndex(value, range);

    if (subIndex > maxAQI) {
      maxAQI = subIndex;
      dominant = pollutant;
    }
  }

  if (maxAQI < 0) return null;

  return {
    aqi: Math.round(maxAQI),
    dominant,
  };
};

