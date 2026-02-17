export const getCityAQI = (records) => {
  if (!records.length) return null;

  let worst = records[0];

  for (const r of records) {
    if (r.aqi > worst.aqi) worst = r;
  }

  return worst;
};
