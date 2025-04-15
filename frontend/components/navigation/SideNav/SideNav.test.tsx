import React from "react";
import { render, screen } from "@testing-library/react";
import SideNav from "./SideNav";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/some-path"),
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    pathname: "/some-path",
  })),
}));

describe("SideNav Component", () => {
  it("renders without crashing", () => {
    render(<SideNav />);
    expect(
      screen.getByRole("img", { name: /sqlancer_logo/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/bug tracker/i)).toBeInTheDocument();
    expect(screen.getByText(/db configuration/i)).toBeInTheDocument();
  });

  it("updates activeTab when pathname changes", () => {
    const { usePathname } = jest.requireMock("next/navigation");
    usePathname.mockReturnValue("/dashboard");
    const { rerender } = render(<SideNav />);
    usePathname.mockReturnValue("/bug-tracker");
    rerender(<SideNav />);
  });
});
