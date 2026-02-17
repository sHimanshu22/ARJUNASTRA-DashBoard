export const exportEventsCSV = (events) => {
  if (!events.length) return;

  const header = ["Time", "Location", "AQI", "Severity"];

  const rows = events.map((e) => [
    new Date(e.time).toLocaleString(),
    e.location,
    e.aqi,
    e.type,
  ]);

  const csv = [header, ...rows]
    .map((r) => r.join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "arjun-astra-incident-report.csv";
  link.click();

  URL.revokeObjectURL(url);
};
