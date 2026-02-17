export const calculateAverages = (records) => {
  if (!records.length) return {};

  const sums = {};
  const keys = ["pm25", "pm10", "no2", "so2", "co", "nh3", "voc"];

  keys.forEach(k => sums[k] = 0);

  records.forEach((r) => {
    keys.forEach((k) => {
      sums[k] += Number(r[k] || 0);
    });
  });

  const avg = {};
  keys.forEach((k) => {
    avg[k] = (sums[k] / records.length).toFixed(1);
  });

  return avg;
};
