import { render, screen } from "@testing-library/react";
import DBMenu from "./DBMenu";
import userEvent from "@testing-library/user-event";

describe("DBMenu test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the DBMenu correctly", async () => {
    render(
      <DBMenu
        anchorEl={null}
        isOpen={true}
        handleClose={jest.fn()}
        handleEditModalOpen={jest.fn()}
        handleDeleteDB={jest.fn()}
      />
    );

    const editMenuItem = screen.getByRole("menuitem", { name: /edit/i });
    const deleteMenuItem = screen.getByRole("menuitem", { name: /delete/i });
    expect(editMenuItem).toBeInTheDocument();
    expect(deleteMenuItem).toBeInTheDocument();
  });

  it("Calls handlers when options are clicked", async () => {
    const handleDeleteDB = jest.fn();
    const handleEditModalOpen = jest.fn();
    const handleClose = jest.fn();

    render(
      <DBMenu
        anchorEl={null}
        isOpen={true}
        handleClose={handleClose}
        handleEditModalOpen={handleEditModalOpen}
        handleDeleteDB={handleDeleteDB}
      />
    );

    const editMenuItem = screen.getByRole("menuitem", { name: /edit/i });
    const deleteMenuItem = screen.getByRole("menuitem", { name: /delete/i });

    await userEvent.click(editMenuItem);
    expect(handleEditModalOpen).toHaveBeenCalled();
    await userEvent.click(deleteMenuItem);
    expect(handleDeleteDB).toHaveBeenCalled();
    expect(handleClose).toHaveBeenCalled();
  });
});
