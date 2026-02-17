import UploadPage from "../modules/upload/UploadPage";
import DashboardLayout from "../ui/layout/DashboardLayout";
import { AQIProvider, useAQI } from "../modules/aqi/aqiContext";
import DashboardPage from "../modules/dashboard/DashboardPage";

const AppContent = () => {
  const { systemState } = useAQI();

  return systemState === "idle" ? <UploadPage /> : <DashboardPage />;
};

function App() {
  return (
    <AQIProvider>
      <DashboardLayout>
        <AppContent />
      </DashboardLayout>
    </AQIProvider>
  );
}

export default App;
