import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DBMS } from "@/types";
import { useMonaco } from "@monaco-editor/react";
import CodeEditor from "./CodeEditor";

jest.mock("@monaco-editor/react", () => ({
  __esModule: true,
  Editor: jest.fn(({ value, onChange, onMount }) => {
    const [internalValue, setInternalValue] = React.useState(value);
    React.useEffect(() => {
      const fakeEditor = {
        trigger: jest.fn(),
        setScrollTop: jest.fn(),
      };
      onMount?.(fakeEditor);
    }, [onMount]);
    return (
      <textarea
        data-testid="code-editor"
        value={internalValue}
        onChange={(e) => {
          setInternalValue(e.target.value);
          onChange?.(e.target.value);
        }}
      />
    );
  }),
  useMonaco: jest.fn(),
}));

describe("CodeEditor test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders CodeEditor initial code and handles change", async () => {
    const mockChangeHandler = jest.fn();
    render(
      <CodeEditor
        dbms={DBMS.postgres}
        code="SELECT * FROM users;"
        handleChange={mockChangeHandler}
      />
    );

    const editor = screen.getByTestId("code-editor");
    expect(editor).toBeInTheDocument();
    expect(editor).toHaveValue("SELECT * FROM users;");

    await userEvent.clear(editor);
    await userEvent.type(editor, "SELECT * FROM books;");

    expect(mockChangeHandler).toHaveBeenLastCalledWith("SELECT * FROM books;");
  });

  it("Assigns the editor ref and calls formatting methods", () => {
    const mockRef = { current: null };
    render(
      <CodeEditor
        dbms={DBMS.sqlite3}
        code="SELECT id FROM orders;"
        handleChange={jest.fn()}
        queryEditorRef={mockRef}
      />
    );
    expect(mockRef.current).toHaveProperty("trigger");
    expect(mockRef.current).toHaveProperty("setScrollTop");
  });

  it("Registers document formatter when monaco is available", () => {
    const mockDispose = jest.fn();
    const registerMock = jest.fn(() => ({ dispose: mockDispose }));
    (useMonaco as jest.Mock).mockReturnValue({
      languages: {
        registerDocumentFormattingEditProvider: registerMock,
      },
    });

    const { unmount } = render(
      <CodeEditor
        dbms={DBMS.duckdb}
        code="SELECT * FROM logs;"
        handleChange={jest.fn()}
      />
    );
    expect(registerMock).toHaveBeenCalledTimes(1);
    unmount();
    expect(mockDispose).toHaveBeenCalled();
  });

  it("Does not register formatter if monaco is not available", () => {
    (useMonaco as jest.Mock).mockReturnValue(undefined);
    const { container } = render(
      <CodeEditor
        dbms={DBMS.duckdb}
        code="SELECT * FROM logs;"
        handleChange={jest.fn()}
      />
    );
    expect(container).toBeTruthy();
  });

  it("Does not fail if queryEditorRef is not provided", () => {
    const { getByTestId } = render(
      <CodeEditor
        dbms={DBMS.postgres}
        code="SELECT 1;"
        handleChange={jest.fn()}
      />
    );
    const editor = getByTestId("code-editor");
    expect(editor).toHaveValue("SELECT 1;");
  });
});
