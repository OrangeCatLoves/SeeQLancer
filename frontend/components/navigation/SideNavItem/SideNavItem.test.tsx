import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SideNavItem from "./SideNavItem";
import { NavLink } from "@/types";
import { useRouter } from "next/navigation";
import HomeIcon from "@mui/icons-material/Home"; // Import a valid Material-UI icon

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("SideNavItem Component", () => {
  const mockSetActiveTab = jest.fn();
  const mockPush = jest.fn();

  const mockNavItem: NavLink = {
    id: 1,
    label: "Dashboard",
    path: "/dashboard",
    icon: HomeIcon, // Use a valid Material-UI icon
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  it("renders correctly with the provided props", () => {
    render(
      <SideNavItem
        navItem={mockNavItem}
        currentTabId={1}
        setActiveTab={mockSetActiveTab}
      />
    );

    // Check if the label is rendered
    expect(screen.getByText("Dashboard")).toBeInTheDocument();

    // Check if the icon is rendered
    expect(screen.getByTestId("HomeIcon")).toBeInTheDocument();

    // Check if the button has the correct styles for the selected tab
    const button = screen.getByRole("button");
    expect(button).toHaveStyle("color: white");
  });

  it("applies the correct styles when not selected", () => {
    render(
      <SideNavItem
        navItem={mockNavItem}
        currentTabId={2} // Different tab ID
        setActiveTab={mockSetActiveTab}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveStyle("color: rgb(159, 168, 218)"); // `indigo[200]`
    expect(button).toHaveStyle("background-color: transparent");
  });

  it("calls router.push and setActiveTab on click", () => {
    render(
      <SideNavItem
        navItem={mockNavItem}
        currentTabId={2}
        setActiveTab={mockSetActiveTab}
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    // Check if router.push was called with the correct path
    expect(mockPush).toHaveBeenCalledWith("/dashboard");

    // Check if setActiveTab was called with the correct ID
    expect(mockSetActiveTab).toHaveBeenCalledWith(1);
  });

  it("applies hover styles when hovered", () => {
    render(
      <SideNavItem
        navItem={mockNavItem}
        currentTabId={2} // Not selected
        setActiveTab={mockSetActiveTab}
      />
    );

    const button = screen.getByRole("button");

    // Simulate hover
    fireEvent.mouseOver(button);

    // Check hover styles
    expect(button).toHaveStyle("background-color: rgba(255, 255, 255, 0.1)");
    expect(button).toHaveStyle("color: white");
  });
});
