import React from "react";
import { render, screen } from "@testing-library/react";
import MetricBox from "./MetricBox";

describe("MetricBox Component", () => {
  it("renders the title and content correctly", () => {
    render(<MetricBox title="Test Title" content="123" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument();
  });

  it("renders children correctly", () => {
    render(
      <MetricBox title="Test Title" content="123">
        <div>Child Content</div>
      </MetricBox>
    );
    expect(screen.getByText("Child Content")).toBeInTheDocument();
  });
});
