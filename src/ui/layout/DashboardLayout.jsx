import TopBar from "./TopBar";
import PageContainer from "./PageContainer";
import useCriticalAlert from "../../modules/aqi/useCriticalAlert";
import CriticalBanner from "../alerts/CriticalBanner";

const DashboardLayout = ({ children }) => {
  const alert = useCriticalAlert();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <TopBar />

      <CriticalBanner alert={alert} />

      <main className="flex-1">
        <PageContainer>{children}</PageContainer>
      </main>
    </div>
  );
};

export default DashboardLayout;
