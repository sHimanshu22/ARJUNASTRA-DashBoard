import StatusDot from "../elements/StatusDot";
import { useAQI } from "../../modules/aqi/aqiContext";
import { getSignalStrength } from "../../modules/aqi/signalResolver";

const TopBar = () => {
  const { lastUpdated } = useAQI();
  const signal = getSignalStrength(lastUpdated);
  const { systemState, resetSystem } = useAQI();

  return (
    <div className="w-full bg-[var(--color-primary)] text-white border-b border-black/20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between">
        {/* LEFT — Identity */}
        <div className="flex items-center gap-6">
          <div className="text-lg font-semibold tracking-wide">ArjunAstra</div>

          <div className="text-sm text-white/70">Monitoring Zone</div>

          <select className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-sm focus:outline-none">
            <option>Mumbai Industrial Belt</option>
            <option>Pune MIDC</option>
            <option>Delhi NCR</option>
          </select>
        </div>

        {/* RIGHT — System Status */}
        <div className="flex items-center gap-6 text-sm">
          {systemState === "active" && (
            <button
              onClick={resetSystem}
              className="ml-4 text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-md hover:bg-white/20 transition"
            >
              New Session
            </button>
          )}
          <div className="flex items-center gap-2">
            <StatusDot status={signal.status} label="Live Feed" />
          </div>

          <div className="text-white/70">Signal: {signal.label}</div>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs">
              A
            </div>
            <span className="text-white/80">Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
