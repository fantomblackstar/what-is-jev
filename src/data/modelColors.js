// Match model families, not row positions or versioned display labels.
export const modelColors = {
  jev: { color: "#4764d4", tint: "#e9edff" },
  gemini: { color: "#178679", tint: "#e1f3ed" },
  claude: { color: "#ca7049", tint: "#fbeade" },
  nano: { color: "#8b5bc7", tint: "#f0e7fa" },
  terra: { color: "#b84e82", tint: "#fae6ef" },
};

export function getModelColor(label) {
  if (label.startsWith("Jev")) return modelColors.jev;
  if (label.startsWith("Gemini")) return modelColors.gemini;
  if (label.startsWith("Claude")) return modelColors.claude;
  if (label.startsWith("GPT-5.4 nano")) return modelColors.nano;
  if (label.startsWith("GPT-5.6 Terra")) return modelColors.terra;
  return { color: "#777481", tint: "#efedf2" };
}
