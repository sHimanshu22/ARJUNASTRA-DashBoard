export const createEvent = (type, location, aqi) => ({
  id: Date.now() + Math.random(),
  type,
  location,
  aqi,
  time: new Date(),
});
