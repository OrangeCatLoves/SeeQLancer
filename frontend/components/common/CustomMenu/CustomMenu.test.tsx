import { render, screen } from "@testing-library/react";

import { MenuItem } from "@mui/material";
import CustomMenu from "./CustomMenu";
import userEvent from "@testing-library/user-event";

const onClick1 = jest.fn();
const onClick2 = jest.fn();

describe("CustomMenu test", () => {
  it("Renders menu items correctly", () => {
    render(
      <CustomMenu open={true} onClose={() => {}}>
        <MenuItem disableRipple>Menu Item 1</MenuItem>
        <MenuItem disableRipple>Menu Item 2</MenuItem>
      </CustomMenu>
    );

    expect(screen.getByText(/Menu Item 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Menu Item 1/i)).toBeInTheDocument();
  });

  it("Calls the respective onClick functions when each MenuItem is clicked", async () => {
    render(
      <CustomMenu open={true} onClose={() => {}}>
        <MenuItem disableRipple onClick={onClick1}>
          Menu Item 1
        </MenuItem>
        <MenuItem disableRipple onClick={onClick2}>
          Menu Item 2
        </MenuItem>
      </CustomMenu>
    );

    await userEvent.click(screen.getByText(/Menu Item 1/i));
    expect(onClick1).toHaveBeenCalled();
    await userEvent.click(screen.getByText(/Menu Item 2/i));
    expect(onClick2).toHaveBeenCalled();
  });
});
