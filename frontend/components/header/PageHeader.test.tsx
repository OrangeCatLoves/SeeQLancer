import { render, screen } from "@testing-library/react";
import PageHeader from "./PageHeader";
import userEvent from "@testing-library/user-event";

describe("PageHeader test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the page header correctly", async () => {
    render(<PageHeader title={"Page title"} />);
    expect(
      screen.getByRole("heading", { name: /page title/i })
    ).toBeInTheDocument();
  });

  it("Renders the page header with a button correctly", async () => {
    render(
      <PageHeader
        title={"Page title"}
        buttonName="button 1"
        hasButton
        onButtonClick={jest.fn()}
      />
    );
    expect(
      screen.getByRole("button", { name: /button 1/i })
    ).toBeInTheDocument();
  });

  it("Calls the provided onClick function when the button is clicked", async () => {
    const onButtonClick = jest.fn();
    render(
      <PageHeader
        title={"Page title"}
        buttonName="button 1"
        hasButton
        onButtonClick={onButtonClick}
      />
    );
    const button = screen.getByRole("button", { name: /button 1/i });
    await userEvent.click(button);
    expect(onButtonClick).toHaveBeenCalled();
  });
});
