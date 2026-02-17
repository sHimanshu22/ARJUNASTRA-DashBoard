export const getAQITrend = (current, previous) => {
  if (!previous) return "stable";

  const diff = current - previous;

  if (Math.abs(diff) < 5) return "stable";
  if (diff > 0) return "rising";
  return "falling";
};
