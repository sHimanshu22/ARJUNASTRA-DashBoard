export const getEnvironmentData = (aqi) => {
  if (!aqi) return { temp: "--", humidity: "--" };

  if (aqi <= 50) return { temp: 26, humidity: 35 };
  if (aqi <= 100) return { temp: 27, humidity: 40 };
  if (aqi <= 200) return { temp: 28, humidity: 45 };
  if (aqi <= 300) return { temp: 29, humidity: 50 };
  if (aqi <= 400) return { temp: 30, humidity: 60 };
  return { temp: 31, humidity: 70 };
};
