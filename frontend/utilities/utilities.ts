import { formatHex, converter, type Okhsl } from "culori";
import { QueryResult, SEVERITY } from "../types";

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
  const lowerCaseInput = input?.toLowerCase();
  if (lowerCaseInput === SEVERITY.TRIVIAL) {
    return 0;
  }
  if (lowerCaseInput === SEVERITY.LOW) {
    return 1;
  }
  if (lowerCaseInput === SEVERITY.MEDIUM) {
    return 2;
  }
  if (lowerCaseInput === SEVERITY.HIGH) {
    return 3;
  }
  if (lowerCaseInput === SEVERITY.CRITICAL) {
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

export function calculateDuration(
  startTime: number,
  endTime: number | null
): string {
  if (!endTime || endTime < startTime) return "N/A";

  const durationSeconds = endTime - startTime;
  const hours = Math.floor(durationSeconds / 3600);
  const minutes = Math.floor((durationSeconds % 3600) / 60);
  const seconds = durationSeconds % 60;

  const parts = [];
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  if (seconds || parts.length === 0) parts.push(`${seconds}s`);

  return parts.join(" ");
}

export function parseUnixTimestamp(timestamp: number | null): string {
  if (timestamp === null) return "N/A";

  const date = new Date(timestamp * 1000);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" });

  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;

  const formattedTime = `${hours}.${minutes < 10 ? "0" : ""}${minutes}${period}`;
  return `${day} ${month} ${formattedTime}`;
}
