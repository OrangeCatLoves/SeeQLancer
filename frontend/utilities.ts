import { formatHex, converter, type Okhsl } from "culori";

const toRgb = converter("rgb");

export const generateLabelColor = () => {
  const color: Okhsl = {
    mode: "okhsl",
    h: Math.random() * 360,
    s: 0.7 + Math.random() * 0.3,
    l: 0.3 + Math.random() * 0.4,
  };
  const rgbColor = toRgb(color);
  return formatHex(rgbColor).toUpperCase();
};

export const isValidHex = (input: string) => {
  return /^#[0-9A-F]{6}$/i.test(input);
};

export const capitaliseFirstLetter = (input: string) => {
  return String(input).charAt(0).toUpperCase() + String(input).slice(1);
};
