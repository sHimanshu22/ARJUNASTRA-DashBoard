import { useAQI } from "../aqi/aqiContext";
import CommandCenter from "../../ui/layout/CommandCenter";
import AQIOverviewPanel from "./panels/AQIOverviewPanel";
import MapView from "../map/MapView";
import MetricsGrid from "../metrics/MetricsGrid";
import useLiveAQI from "../../core/hooks/useLiveAQI";
import EventLogPanel from "./panels/EventLogPanel";

const DashboardPage = () => {
  const { records } = useAQI();
  if (!records.length) return null;
  useLiveAQI();

return (
  <CommandCenter
    topLeft={<AQIOverviewPanel />}
    topRight={<MapView />}
    strip={<MetricsGrid />}
    log={<EventLogPanel />}
  />
);


};

export default DashboardPage;
