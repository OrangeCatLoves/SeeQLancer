import { SEVERITY } from "../types";
import {
  calculateDuration,
  capitaliseFirstLetter,
  compareResults,
  convertSeverityToInt,
  generateLabelColor,
  getSeverityColor,
  isNumber,
  isValidHex,
  parseUnixTimestamp,
} from "./utilities";

describe("isValidHex() test", () => {
  it("Returns false when valid hexcode is passed", () => {
    expect(isValidHex("#FFFFFF")).toBe(true);
    expect(isValidHex("#fffFFF")).toBe(true);
    expect(isValidHex("#123abc")).toBe(true);
  });

  it("Returns false when invalid hexcode is passed", () => {
    expect(isValidHex("123456")).toBe(false); // missing #
    expect(isValidHex("#12345G")).toBe(false); // invalid characters
    expect(isValidHex("#1234567")).toBe(false); // excess characters
  });
});

describe("capitaliseFirstLetter() test", () => {
  it("Capitalises the first letter of proper strings", () => {
    expect(capitaliseFirstLetter("hello")).toBe("Hello");
    expect(capitaliseFirstLetter("Hello")).toBe("Hello");
    expect(capitaliseFirstLetter("1hello")).toBe("1hello");
  });

  it("Handles edge case strings", () => {
    expect(capitaliseFirstLetter("h")).toBe("H");
    expect(capitaliseFirstLetter("")).toBe("");
  });
});

describe("convertSeverityToInt() test", () => {
  it("Converts valid severity strings to int", () => {
    expect(convertSeverityToInt("TRIVIAL")).toBe(0);
    expect(convertSeverityToInt("low")).toBe(1);
    expect(convertSeverityToInt("Medium")).toBe(2);
    expect(convertSeverityToInt("HIGH")).toBe(3);
    expect(convertSeverityToInt("critical")).toBe(4);
  });

  it("Handles invalid or undefined severity values", () => {
    expect(convertSeverityToInt("unknown")).toBe(-1);
    expect(convertSeverityToInt("")).toBe(-1);
    expect(convertSeverityToInt(undefined)).toBe(-1);
  });
});

describe("calculateDuration() test", () => {
  it("Converts 2 durations in seconds to a correctly formatted string", () => {
    expect(calculateDuration(0, 3600)).toBe("1h");
    expect(calculateDuration(0, 3665)).toBe("1h 1m 5s");
    expect(calculateDuration(0, 59)).toBe("59s");
    expect(calculateDuration(0, 0)).toBe("N/A");
  });

  it("Handles invalid duration values", () => {
    expect(calculateDuration(3600, 3599)).toBe("N/A"); // duration end < start
    expect(calculateDuration(10, null)).toBe("N/A");
  });
});

describe("isNumber() test", () => {
  it("Returns true when the input value is a valid number", () => {
    expect(isNumber(123)).toBe(true);
    expect(isNumber("123")).toBe(true);
    expect(isNumber(0)).toBe(true);
  });

  it("Returns false when the input values are invalid", () => {
    expect(isNumber("")).toBe(false);
    expect(isNumber(undefined)).toBe(false);
    expect(isNumber("abc")).toBe(false);
    expect(isNumber(NaN)).toBe(false);
    expect(isNumber("NaN")).toBe(false);
  });
});

describe("isNumber() test", () => {
  it("Returns true when the input value is a valid number", () => {
    expect(isNumber(123)).toBe(true);
    expect(isNumber("123")).toBe(true);
    expect(isNumber(0)).toBe(true);
  });

  it("Returns false when the input values are invalid", () => {
    expect(isNumber("")).toBe(false);
    expect(isNumber(undefined)).toBe(false);
    expect(isNumber("abc")).toBe(false);
    expect(isNumber(NaN)).toBe(false);
    expect(isNumber("NaN")).toBe(false);
  });
});

describe("compareResults() test", () => {
  it("Returns true when the strings being compared are equivalent", () => {
    const queryResults = {
      result1: "hello world",
      result2: "hello    world ",
      result3: " hello world ",
    };
    expect(compareResults(queryResults)).toBe(true);
  });

  it("Returns false when at least one of the strings are different", () => {
    const queryResults = {
      result1: "hello world",
      result2: "hello world!",
      result3: "hello world",
    };
    expect(compareResults(queryResults)).toBe(false);
  });

  it("Returns true when there is only one string (since there is nothing to compare)", () => {
    const queryResults = {
      result1: "one result",
    };
    expect(compareResults(queryResults)).toBe(true);
  });

  it("Returns true when there is no query string", () => {
    const queryResults = {};
    expect(compareResults(queryResults)).toBe(true);
  });
});

describe("getSeverityColor() test", () => {
  it("Returns the correct color for each corresponding severity level", () => {
    expect(getSeverityColor(SEVERITY.TRIVIAL)).toBe("info.light");
    expect(getSeverityColor(SEVERITY.CRITICAL)).toBe("error.light");
    expect(getSeverityColor(SEVERITY.HIGH)).toBe("warning.main");
    expect(getSeverityColor(SEVERITY.MEDIUM)).toBe("warning.light");
    expect(getSeverityColor(SEVERITY.LOW)).toBe("success.main");
  });

  it("Handles case insensitive severity strings", () => {
    expect(getSeverityColor("critical")).toBe("error.light");
    expect(getSeverityColor("HIGH")).toBe("warning.main");
  });

  it("Returns a default gray color for an unknown input", () => {
    expect(getSeverityColor("unknown")).toBe("grey.500");
    expect(getSeverityColor("")).toBe("grey.500");
  });
});

describe("generateLabelColor() test", () => {
  it("Returns a valid 6-digit uppercase hex color code", () => {
    const hexcode = generateLabelColor();
    expect(typeof hexcode).toBe("string");
    expect(hexcode).toMatch(/^#[0-9A-F]{6}$/);
  });

  it("Generates different values on multiple calls", () => {
    // might be flaky test
    const hexCode1 = generateLabelColor();
    const hexCode2 = generateLabelColor();
    expect(hexCode1).not.toBe(hexCode2);
  });
});

describe("parseUnixTimestamp() test", () => {
  it('Returns "N/A" for invalid input', () => {
    expect(parseUnixTimestamp(null)).toBe("N/A");
  });

  it("Formats unix timestamp correctly to Singapore time string", () => {
    // should format to local time (SGT)
    const timestamp1 = Date.UTC(2024, 0, 1, 9, 5) / 1000;
    expect(parseUnixTimestamp(timestamp1)).toBe("1 Jan 5.05pm");
    const timestamp2 = Date.UTC(2024, 2, 15, 15, 20) / 1000;
    expect(parseUnixTimestamp(timestamp2)).toBe("15 Mar 11.20pm");
    const timestamp3 = Date.UTC(2024, 4, 10, 0, 0) / 1000;
    expect(parseUnixTimestamp(timestamp3)).toBe("10 May 8.00am");
    const timestamp4 = Date.UTC(2024, 6, 22, 12, 0) / 1000;
    expect(parseUnixTimestamp(timestamp4)).toBe("22 Jul 8.00pm");
  });
});
