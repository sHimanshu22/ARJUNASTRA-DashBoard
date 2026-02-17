export const getAQITheme = (category) => {
  if (!category) return {};

  switch (category.label) {
    case "Good":
    case "Satisfactory":
      return {
        bg: "bg-green-50",
        text: "text-[var(--color-safe)]",
        border: "border-green-200",
      };

    case "Moderate":
      return {
        bg: "bg-amber-50",
        text: "text-[var(--color-warning)]",
        border: "border-amber-200",
      };

    case "Poor":
    case "Very Poor":
    case "Severe":
      return {
        bg: "bg-red-50",
        text: "text-[var(--color-danger)]",
        border: "border-red-200",
      };

    default:
      return {};
  }
};
