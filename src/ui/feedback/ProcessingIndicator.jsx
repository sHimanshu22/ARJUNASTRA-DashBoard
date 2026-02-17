const ProcessingIndicator = ({ text = "Processing data..." }) => {
  return (
    <div className="flex items-center justify-center gap-3 text-sm text-[var(--color-muted)] mt-4">
      <span className="w-4 h-4 border-2 border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin" />
      <span>{text}</span>
    </div>
  );
};

export default ProcessingIndicator;
