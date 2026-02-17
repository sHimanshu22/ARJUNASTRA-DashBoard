const CriticalBanner = ({ alert }) => {
  if (!alert) return null;

  return (
    <div className="w-full bg-[var(--color-danger)] text-white text-sm px-6 py-2 flex items-center justify-center animate-pulse">
      <span className="font-semibold mr-2">SEVERE AIR QUALITY ALERT:</span>
      {alert.location} — AQI {alert.aqi}. Immediate action recommended.
    </div>
  );
};

export default CriticalBanner;
