const Section = ({ title, right, children }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-[var(--color-muted)] uppercase">
          {title}
        </h2>
        {right && <div>{right}</div>}
      </div>

      {children}
    </div>
  );
};

export default Section;
