import { render, screen } from "@testing-library/react";
import { LabelType } from "@/types";
import EditLabels from "./EditLabels";
import userEvent from "@testing-library/user-event";

const mockLabels: LabelType[] = [
  {
    labelId: 1,
    color: "#D9012E",
    description: "Mock description 1",
    value: "Mock title 1",
  },
  {
    labelId: 2,
    color: "#D9012E",
    description: "Mock description 2",
    value: "Mock title 2",
  },
];

describe("EditLabels test", () => {
  it("Renders the EditLabels section correctly", () => {
    render(<EditLabels labels={mockLabels} handleDeleteLabel={jest.fn()} />);

    expect(screen.getByText(/mock title 1/i)).toBeInTheDocument();
    expect(screen.getByText(/mock description 1/i)).toBeInTheDocument();
    expect(screen.getByText(/mock title 2/i)).toBeInTheDocument();
    expect(screen.getByText(/mock description 2/i)).toBeInTheDocument();
    const deleteButtons = screen.getAllByLabelText("delete"); // there should be 2 delete buttons, since 2 labels
    expect(deleteButtons.length).toBe(2);
  });

  it("Renders empty EditLabels section correctly", () => {
    render(<EditLabels labels={[]} handleDeleteLabel={jest.fn()} />);
    expect(screen.getByText(/no labels yet/i)).toBeInTheDocument();
  });

  it("Calls handleDeleteLabel with correct labelId when first label's delete button is clicked", async () => {
    const handleDelete = jest.fn();
    render(<EditLabels labels={mockLabels} handleDeleteLabel={handleDelete} />);
    const deleteButtons = screen.getAllByLabelText("delete");
    await userEvent.click(deleteButtons[0]); // try to delete the first label
    // the handleDeleteLabel function should have been called with labelId 1
    expect(handleDelete).toHaveBeenCalledWith(1);
  });
});
