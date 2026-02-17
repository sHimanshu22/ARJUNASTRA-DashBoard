export const getSignalStrength = (lastUpdated) => {
  if (!lastUpdated) return { label: "No Data", status: "offline" };

  const diff = (Date.now() - new Date(lastUpdated).getTime()) / 1000;

  if (diff <= 10) return { label: "Strong", status: "live" };
  if (diff <= 30) return { label: "Weak", status: "delayed" };
  return { label: "Lost", status: "offline" };
};
