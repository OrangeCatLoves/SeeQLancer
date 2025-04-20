import React from "react";
import { render, screen } from "@testing-library/react";
import ResultSection from "./ResultSection";
import userEvent from "@testing-library/user-event";

const mockResultsDifferent = ["Result 1", "Result 2"];
const mockResultsSame = ["Result 1", "Result 1"];

describe("ResultSection test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders ResultSection with the correct results", async () => {
    render(<ResultSection results={mockResultsDifferent} />);
    expect(screen.getByText(/query 1 result/i)).toBeInTheDocument();
    expect(screen.getByText(/query 2 result/i)).toBeInTheDocument();
    expect(screen.getByText(/result 1/i)).toBeInTheDocument();
  });

  it("Displays the other result when the query result tab is selected", async () => {
    render(<ResultSection results={mockResultsDifferent} />);
    const query2ResultTab = screen.getByText(/query 2 result/i);
    await userEvent.click(query2ResultTab);
    expect(screen.getByText(/result 2/i)).toBeInTheDocument();
  });

  it("Correctly displays that the 2 result sets do not match", async () => {
    render(<ResultSection results={mockResultsDifferent} />);
    expect(
      screen.getByText(/queries produced different results/i)
    ).toBeInTheDocument();
  });

  it("Correctly displays that the 2 result sets match", async () => {
    render(<ResultSection results={mockResultsSame} />);
    expect(screen.getByText(/result sets match/i)).toBeInTheDocument();
  });
});
