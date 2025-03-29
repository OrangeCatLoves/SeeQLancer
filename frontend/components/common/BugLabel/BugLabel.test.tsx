import { render, screen } from "@testing-library/react";
import BugLabel from "./BugLabel";
import { LabelType } from "@/types";
import userEvent from "@testing-library/user-event";

const mockLabel: LabelType = {
  labelId: 1,
  color: "#4FB2ED",
  description: "mock label description",
  value: "mock label title",
};

describe("BugLabel test", () => {
  it("Renders the label with the correct title", () => {
    render(<BugLabel label={mockLabel} />);
    expect(screen.queryByText(/mock label title/i)).toBeInTheDocument();
  });

  it("Displays the label description when hovering over the label by default", async () => {
    render(<BugLabel label={mockLabel} />);
    const label = screen.getByText(/mock label title/i);
    await userEvent.hover(label);
    const description = await screen.findByText(/mock label description/i);
    expect(description).toBeInTheDocument();
  });

  it("Does not display the label description when hovering over the label when disableTooltip is true", async () => {
    render(<BugLabel label={mockLabel} disableTooltip />);
    const label = screen.getByText(/mock label title/i);
    await userEvent.hover(label);
    const description = screen.queryByText(/mock label description/i);
    expect(description).not.toBeInTheDocument();
  });
});
