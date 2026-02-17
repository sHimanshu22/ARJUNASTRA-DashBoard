import Papa from "papaparse";

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const cleaned = results.data.map((row) => ({
            location: row.location,
            lat: Number(row.lat),
            lng: Number(row.lng),

            pm25: Number(row.PM25),
            pm10: Number(row.PM10),
            no2: Number(row.NO2),
            so2: Number(row.SO2),
            co: Number(row.CO),
            nh3: Number(row.NH3),
            voc: Number(row.VOC),

            timestamp: new Date(row.timestamp),
          }));

          resolve(cleaned);
        } catch {
          reject("Invalid CSV structure");
        }
      },
      error: () => reject("CSV parsing failed"),
    });
  });
};
