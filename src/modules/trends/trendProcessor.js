export const buildTrendData = (records) => {
  if (!records.length) return [];

  const bucket = {};

  records.forEach((r) => {
    const time = new Date(r.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (!bucket[time]) {
      bucket[time] = { total: 0, count: 0 };
    }

    bucket[time].total += r.aqi;
    bucket[time].count += 1;
  });

  return Object.entries(bucket).map(([time, v]) => ({
    time,
    aqi: Math.round(v.total / v.count),
  }));
};
