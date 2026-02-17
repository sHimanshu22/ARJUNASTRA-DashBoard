import { useMemo } from "react";
import { useAQI } from "./aqiContext";
import { getCityAQI } from "./cityAqi";

const useCriticalAlert = () => {
  const { records } = useAQI();

  return useMemo(() => {
    if (!records.length) return null;

    const worst = getCityAQI(records);
    if (!worst) return null;

    if (worst.aqi >= 400) {
      return {
        location: worst.location,
        aqi: worst.aqi,
        category: worst.category.label,
      };
    }

    return null;
  }, [records]);
};

export default useCriticalAlert;

// const useCriticalAlert = () => {
//   const { records } = useAQI();

//   return useMemo(() => {
//     if (!records.length) return null;

//     const worst = getCityAQI(records);
//     if (!worst) return null;

//     console.log("WORST AQI:", worst.aqi); // 👈 ADD THIS

//     if (worst.aqi >= 400) {
//       console.log("SEVERE TRIGGERED"); // 👈 ADD THIS
//       return {
//         location: worst.location,
//         aqi: worst.aqi,
//         category: worst.category.label,
//       };
//     }

//     return null;
//   }, [records]);
// };
