import Color from "color";

export default function getHexFromColorName(name: string) {
  try {
    return Color(name).hex();
  } catch {
    return null; // invalid color
  }
}
