import { render, screen } from "@testing-library/react";
import EmptyState from "./EmptyState";

describe("EmptyState test", () => {
  it("Renders the empty state component correctly", () => {
    render(
      <EmptyState
        imagePath={"no_data.svg"}
        title={"Mock title content"}
        body={"Mock body content"}
      />
    );
    expect(screen.getByText(/mock title content/i)).toBeInTheDocument();
    expect(screen.getByText(/mock body content/i)).toBeInTheDocument();
  });
});
