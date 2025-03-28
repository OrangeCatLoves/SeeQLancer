import { render, screen } from "@testing-library/react";
import CreateLabel from "./CreateLabel";
import { LabelType } from "@/types";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

const CreateLabelWrapper = () => {
  const [label, setLabel] = useState<LabelType>({
    labelId: -1,
    color: "#D9012E",
    description: "",
    value: "",
  });
  return <CreateLabel label={label} setLabel={setLabel} />;
};

describe("CreateLabel test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the CreateLabel section correctly", async () => {
    render(<CreateLabelWrapper />);

    const valueTextField = screen.getByRole("textbox", { name: "Label" });
    const descriptionTextField = screen.getByRole("textbox", {
      name: /description/i,
    });
    const colorTextField = screen.getByRole("textbox", {
      name: /label color/i,
    });

    expect(valueTextField).toBeInTheDocument();
    expect(descriptionTextField).toBeInTheDocument();
    expect(colorTextField).toBeInTheDocument();
  });

  it("Displays the input text values correctly", async () => {
    render(<CreateLabelWrapper />);

    const valueTextField = screen.getByRole("textbox", { name: "Label" });
    const descriptionTextField = screen.getByRole("textbox", {
      name: /description/i,
    });
    const colorTextField = screen.getByRole("textbox", {
      name: /label color/i,
    });

    await userEvent.type(valueTextField, "Mock label title");
    await userEvent.type(descriptionTextField, "Mock label description");
    await userEvent.clear(colorTextField);
    await userEvent.type(colorTextField, "#FFFFFF");

    expect(valueTextField).toHaveValue("Mock label title");
    expect(descriptionTextField).toHaveValue("Mock label description");
    expect(colorTextField).toHaveValue("#FFFFFF");
  });

  it("Displays an error message when the user inputs an invalid color code", async () => {
    render(<CreateLabelWrapper />);

    const colorTextField = screen.getByRole("textbox", {
      name: /label color/i,
    });

    await userEvent.clear(colorTextField);

    expect(colorTextField).toHaveValue("");
    expect(screen.getByText(/invalid hex color code/i)).toBeInTheDocument();
  });
});
