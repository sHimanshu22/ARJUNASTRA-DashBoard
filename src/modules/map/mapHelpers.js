export const getAQIColor = (category) => {
  if (!category) return "#999";

  switch (category.color) {
    case "safe":
      return "var(--color-safe)";
    case "warning":
      return "var(--color-warning)";
    case "danger":
      return "var(--color-danger)";
    default:
      return "#999";
  }
};

export const getRadius = (aqi) => {
  if (!aqi) return 8;
  return Math.max(8, Math.min(aqi / 5, 40));
};
