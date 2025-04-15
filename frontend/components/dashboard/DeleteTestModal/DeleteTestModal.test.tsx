import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DeleteTestModal from "./DeleteTestModal";

describe("DeleteTestModal Component", () => {
  it("renders the modal when open is true", () => {
    render(
      <DeleteTestModal open={true} onClose={jest.fn()} onConfirm={jest.fn()} />
    );

    // Check if the modal content is rendered
    expect(screen.getByText(/Confirm Delete/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /Deleting this test will delete all its associated bugs. Are You Sure?/i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Cancel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Delete/i })).toBeInTheDocument();
  });

  it("does not render the modal when open is false", () => {
    render(
      <DeleteTestModal open={false} onClose={jest.fn()} onConfirm={jest.fn()} />
    );

    // Check that the modal content is not rendered
    expect(screen.queryByText(/Confirm Delete/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(
        /Deleting this test will delete all its associated bugs. Are You Sure?/i
      )
    ).not.toBeInTheDocument();
  });

  it("calls onClose when the Cancel button is clicked", () => {
    const mockOnClose = jest.fn();
    render(
      <DeleteTestModal
        open={true}
        onClose={mockOnClose}
        onConfirm={jest.fn()}
      />
    );

    // Click the "Cancel" button
    const cancelButton = screen.getByRole("button", { name: /Cancel/i });
    fireEvent.click(cancelButton);

    // Assert that onClose was called
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("calls onConfirm when the Delete button is clicked", () => {
    const mockOnConfirm = jest.fn();
    render(
      <DeleteTestModal
        open={true}
        onClose={jest.fn()}
        onConfirm={mockOnConfirm}
      />
    );

    // Click the "Delete" button
    const deleteButton = screen.getByRole("button", { name: /Delete/i });
    fireEvent.click(deleteButton);

    // Assert that onConfirm was called
    expect(mockOnConfirm).toHaveBeenCalledTimes(1);
  });
});
