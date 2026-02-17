const MapControls = ({ mode, setMode }) => {
  const btn = (label, value) =>
    `px-3 py-1 text-xs rounded-md border ${
      mode === value
        ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
        : "bg-white text-[var(--color-muted)] border-[var(--color-border)]"
    }`;

  return (
    <div className="absolute top-4 right-4 flex gap-2 z-[1000]">
      <button className={btn("Map", "map")} onClick={() => setMode("map")}>
        Map
      </button>
      <button className={btn("Satellite", "sat")} onClick={() => setMode("sat")}>
        Satellite
      </button>
    </div>
  );
};

export default MapControls;
