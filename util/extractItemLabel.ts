export function extractItemLabel(label: string) {
  if (!label) return [];

  const parts = label.split("|");
  return parts;
}

export function capitalizeFirstLetter(str: string) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
