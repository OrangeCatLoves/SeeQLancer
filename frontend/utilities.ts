import { formatHex, converter, type Okhsl } from "culori";
import { SEVERITY } from "./types";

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

export const convertSeverityToInt = (input: SEVERITY | null) => {
  if (input === SEVERITY.LOW) {
    return 0;
  }
  if (input === SEVERITY.MEDIUM) {
    return 1;
  }
  if (input === SEVERITY.HIGH) {
    return 2;
  }
  if (input === SEVERITY.CRITICAL) {
    return 3;
  }
  return -1;
};

export const getSeverityColor = (severity: SEVERITY) => {
  switch (severity) {
    case SEVERITY.CRITICAL:
      return "error.light";
    case SEVERITY.HIGH:
      return "warning.main";
    case SEVERITY.MEDIUM:
      return "warning.light";
    case SEVERITY.LOW:
      return "success.main";
    default:
      return "grey.500";
  }
};
