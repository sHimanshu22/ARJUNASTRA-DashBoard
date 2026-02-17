export const getAQICategory = (aqi) => {
  if (aqi <= 50) return { label: "Good", color: "safe" };
  if (aqi <= 100) return { label: "Satisfactory", color: "safe" };
  if (aqi <= 200) return { label: "Moderate", color: "warning" };
  if (aqi <= 300) return { label: "Poor", color: "warning" };
  if (aqi <= 400) return { label: "Very Poor", color: "danger" };
  return { label: "Severe", color: "danger" };
};
