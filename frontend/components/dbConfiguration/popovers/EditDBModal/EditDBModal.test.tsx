import { fireEvent, render, screen } from "@testing-library/react";
import EditDBModal from "./EditDBModal";
import { DatabaseType, DBMS } from "@/types";
import { NotificationProvider } from "@/context/NotificationContext";
import userEvent from "@testing-library/user-event";

const mockDB: DatabaseType = {
  databaseId: -1,
  title: "Postgres V1",
  dbms: DBMS.postgres,
  hostname: "localhost",
  port: "5432",
  username: "postgres",
  password: "postgres",
};

describe("EditDBModal test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the EditDBModal correctly", async () => {
    render(
      <NotificationProvider>
        <EditDBModal
          selectedDB={mockDB}
          isOpen={true}
          handleClose={jest.fn()}
          handleEditDB={jest.fn()}
          handleCreateDB={jest.fn()}
        />
      </NotificationProvider>
    );
    expect(
      screen.getByRole("textbox", {
        name: /title/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByTestId("select-dbms")).toBeInTheDocument(); // dbms dropdown
    expect(
      screen.getByRole("textbox", { name: /hostname\/filename/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /port/i })).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: /username/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: /password/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i }));
    const saveButton = screen.getByRole("button", { name: /save/i });
    expect(saveButton).toBeInTheDocument();
    expect(saveButton).toBeDisabled();
  });

  it("Calls handleCreateDB when the save button is clicked and a selectedDB is not present", async () => {
    const handleCreateDB = jest.fn();
    render(
      <NotificationProvider>
        <EditDBModal
          selectedDB={null}
          isOpen={true}
          handleClose={jest.fn()}
          handleEditDB={jest.fn()}
          handleCreateDB={handleCreateDB}
        />
      </NotificationProvider>
    );
    const titleTextField = screen.getByRole("textbox", {
      name: /title/i,
    });
    const hostnameTextField = screen.getByRole("textbox", {
      name: /hostname\/filename/i,
    });
    const portTextField = screen.getByRole("textbox", { name: /port/i });

    const usernameTextField = screen.getByRole("textbox", {
      name: /username/i,
    });

    const passwordTextField = screen.getByRole("textbox", {
      name: /password/i,
    });
    await userEvent.clear(titleTextField);
    await userEvent.type(titleTextField, mockDB.title);

    const dbmsDropdown = screen.getByRole("combobox");
    fireEvent.mouseDown(dbmsDropdown);
    const duckDBOption = await screen.findByText(
      "postgres",
      {},
      { timeout: 1000 }
    );
    fireEvent.click(duckDBOption);

    await userEvent.clear(hostnameTextField);
    await userEvent.type(hostnameTextField, mockDB.hostname);

    await userEvent.clear(portTextField);
    await userEvent.type(portTextField, mockDB.port);

    await userEvent.clear(usernameTextField);
    await userEvent.type(usernameTextField, mockDB.username ?? "");

    await userEvent.clear(passwordTextField);
    await userEvent.type(passwordTextField, mockDB.password ?? "");

    const saveButton = screen.getByRole("button", { name: /save/i });
    expect(saveButton).not.toBeDisabled();

    await userEvent.click(saveButton);
    expect(handleCreateDB).toHaveBeenCalledWith(mockDB);
  });

  it("Calls handleEditDB when the save button is clicked and a selectedDB is present", async () => {
    const handleEditDB = jest.fn();
    render(
      <NotificationProvider>
        <EditDBModal
          selectedDB={{ ...mockDB, databaseId: 3 }}
          isOpen={true}
          handleClose={jest.fn()}
          handleEditDB={handleEditDB}
          handleCreateDB={jest.fn()}
        />
      </NotificationProvider>
    );
    const titleTextField = screen.getByRole("textbox", {
      name: /title/i,
    });

    await userEvent.clear(titleTextField);
    await userEvent.type(titleTextField, "New database title");

    const saveButton = screen.getByRole("button", { name: /save/i });
    expect(saveButton).not.toBeDisabled();

    await userEvent.click(saveButton);
    expect(handleEditDB).toHaveBeenCalledWith(3, {
      ...mockDB,
      title: "New database title",
      databaseId: 3,
    });
  });

  it("Calls handleClose when the close button is clicked", async () => {
    const handleClose = jest.fn();
    render(
      <NotificationProvider>
        <EditDBModal
          selectedDB={{ ...mockDB, databaseId: 3 }}
          isOpen={true}
          handleClose={handleClose}
          handleEditDB={jest.fn()}
          handleCreateDB={jest.fn()}
        />
      </NotificationProvider>
    );
    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    await userEvent.click(cancelButton);
    expect(handleClose).toHaveBeenCalled();
  });
});
