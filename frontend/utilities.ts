import { formatHex, converter, type Okhsl } from "culori";
import { QueryResult, SEVERITY } from "./types";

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

export const convertSeverityToInt = (input?: string) => {
  if (input === SEVERITY.TRIVIAL) {
    return 0;
  }
  if (input === SEVERITY.LOW) {
    return 1;
  }
  if (input === SEVERITY.MEDIUM) {
    return 2;
  }
  if (input === SEVERITY.HIGH) {
    return 3;
  }
  if (input === SEVERITY.CRITICAL) {
    return 4;
  }
  return -1;
};

export const getSeverityColor = (severity: string) => {
  switch (severity.toLowerCase()) {
    case SEVERITY.TRIVIAL:
      return "info.light";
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


export const compareResults = (queryResults: QueryResult) => {
  const normalizeString = (str: string) => str.replace(/\s+/g, " ").trim();
  const resultSets = Object.values(queryResults).map(normalizeString);
  return resultSets.every((result) => result === resultSets[0]);
};

export function isNumber(value?: string | number): boolean {
  return value != null && value !== "" && !isNaN(Number(value.toString()));
}
