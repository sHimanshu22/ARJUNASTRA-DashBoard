export const formatNumber = (n) => {
  if (n === null || n === undefined || isNaN(n)) return "--";
  return Number(n).toFixed(1);
};

export const formatTime = (date) => {
  if (!date) return "--";
  return new Date(date).toLocaleString();
};
