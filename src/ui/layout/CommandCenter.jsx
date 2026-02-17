const CommandCenter = ({ topLeft, topRight, strip, log }) => {
  return (
    <div className="flex flex-col gap-4">

      {/* Row 1 */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4">{topLeft}</div>
        <div className="col-span-8">{topRight}</div>
      </div>

      {/* Row 2 — full width pollutant strip */}
      <div className="w-full">
        {strip}
      </div>

      {/* Row 3 — log below */}
      <div className="w-full">
        {log}
      </div>

    </div>
  );
};

export default CommandCenter;
