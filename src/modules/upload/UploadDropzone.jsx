import { useRef } from "react";
import Card from "../../ui/elements/Card";

const UploadDropzone = ({ onFile }) => {
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    onFile(file);
  };

  return (
    <Card className="max-w-xl mx-auto">
      <div
        className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-10 text-center cursor-pointer hover:border-[var(--color-accent)] transition"
        onClick={() => inputRef.current.click()}
      >
        <p className="text-sm text-[var(--color-muted)]">
          Upload Drone Pollution CSV
        </p>

        <p className="mt-2 text-xs text-[var(--color-muted)]">
          Click or drag file here
        </p>

        <input
          type="file"
          accept=".csv"
          ref={inputRef}
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>
    </Card>
  );
};

export default UploadDropzone;
