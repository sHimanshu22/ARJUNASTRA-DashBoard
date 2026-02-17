import clsx from "clsx";

const Card = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "bg-[var(--color-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]",
        "p-5",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
