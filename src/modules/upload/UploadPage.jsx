import { useState } from "react";
import Section from "../../ui/layout/Section";
import UploadDropzone from "./UploadDropzone";
import { parseCSV } from "./csvParser";
import { calculateAQI } from "../aqi/aqiCalculator";
import { getAQICategory } from "../aqi/categoryResolver";
import { useAQI } from "../aqi/aqiContext";
import Card from "../../ui/elements/Card";
import ProcessingIndicator from "../../ui/feedback/ProcessingIndicator";

const UploadPage = () => {
  const [status, setStatus] = useState("");
  const { loadRecords } = useAQI(); // ⭐ get global loader

  const handleFile = async (file) => {
    setStatus("processing");

    try {
      const data = await parseCSV(file);

      const enriched = data.map((row) => {
        const result = calculateAQI(row);
        if (!result) return row;

        const category = getAQICategory(result.aqi);

        return {
          ...row,
          aqi: result.aqi,
          dominant: result.dominant,
          category,
        };
      });

      // store globally
      loadRecords(enriched);

      setStatus("done");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-xl">
        <Card className="p-10 text-center">
          {/* Logo */}
          <div className="w-14 h-14 mx-auto rounded-xl bg-[var(--color-primary)] flex items-center justify-center mb-5">
            <div className="w-5 h-5 border-2 border-white rounded-full" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-semibold text-[var(--color-primary)]">
            ArjunAstra Monitor
          </h1>

          <p className="text-sm text-[var(--color-muted)] mt-1 mb-8">
            Official Environmental Monitoring Interface
          </p>

          {/* Upload */}
          <UploadDropzone onFile={handleFile} />

          {/* Status */}
          {status === "processing" && (
            <ProcessingIndicator text="Validating drone dataset..." />
          )}

          {status === "done" && (
            <p className="text-sm text-[var(--color-safe)] mt-4">
              Dataset loaded successfully
            </p>
          )}

          {status === "error" && (
            <p className="text-sm text-[var(--color-danger)] mt-4">
              Invalid file format
            </p>
          )}

          {/* Divider */}
          <div className="border-t border-[var(--color-border)] my-8" />

          {/* System notice */}
          <div className="flex items-start gap-3 text-left">
            <div className="text-[var(--color-muted)] mt-0.5">ⓘ</div>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Ensure data follows the IEC 60068-2 standard format. Encrypted
              files require authorization via the secure gateway.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UploadPage;
