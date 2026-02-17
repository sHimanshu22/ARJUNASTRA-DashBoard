export const getHealthAdvisory = (categoryLabel) => {
  switch (categoryLabel) {
    case "Good":
      return "Air quality is satisfactory. Ideal for outdoor activities.";

    case "Satisfactory":
      return "Acceptable air quality. Sensitive individuals should monitor symptoms.";

    case "Moderate":
      return "People with respiratory conditions should limit prolonged outdoor exertion.";

    case "Poor":
      return "Air quality is unhealthy for sensitive groups. Reduce prolonged outdoor exposure.";

    case "Very Poor":
      return "Avoid outdoor activities. Respiratory irritation likely for general population.";

    case "Severe":
      return "Health alert. Everyone should remain indoors and minimize exposure.";

    default:
      return "";
  }
};
