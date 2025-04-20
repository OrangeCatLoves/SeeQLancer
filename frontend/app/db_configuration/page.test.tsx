import React from "react";
import { render, screen, within } from "@testing-library/react";
import DBConfiguration from "./page";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { NotificationProvider } from "@/context/NotificationContext";
import userEvent from "@testing-library/user-event";

const queryClient = new QueryClient();

const mockDBResponse = {
  success: true,
  data: [
    {
      databaseId: 3,
      title: "Default DuckDB",
      dbms: "duckdb",
      hostname: "",
      port: "",
      username: "",
      password: "",
    },
    {
      databaseId: 4,
      title: "Default SQLite",
      dbms: "sqlite3",
      hostname: "",
      port: "",
      username: "",
      password: "",
    },
    {
      databaseId: 8,
      title: "Default H2",
      dbms: "h2",
      hostname: "",
      port: "",
      username: "sa",
      password: "",
    },
    {
      databaseId: 12,
      title: "PSQL Test",
      dbms: "postgres",
      hostname: "localhost",
      port: "5432",
      username: "postgres",
      password: "postgres",
    },
    {
      databaseId: 14,
      title: "DDB Test",
      dbms: "duckdb",
      hostname: "databaseFile",
      port: "0",
      username: "",
      password: "",
    },
  ],
  message: "Databases fetched successfully",
};

const mockEditDBMutation = {
  mutate: jest.fn(),
};

const mockDeleteDBMutation = {
  mutate: jest.fn(),
};

jest.mock("@tanstack/react-query", () => ({
  ...jest.requireActual("@tanstack/react-query"),
  useQuery: jest.fn(),
  useMutation: jest.fn((opts) => {
    if (opts?.mutationFn?.name === "deleteDBConfig") {
      return mockDeleteDBMutation;
    } else if (opts?.mutationFn?.name === "editDBConfig") {
      return mockEditDBMutation;
    }
    return {
      mutate: jest.fn(),
    };
  }),
}));

(useQuery as jest.Mock).mockImplementation(({ queryKey }) => {
  if (queryKey[0] === "getAllDBConfigs") {
    return {
      data: mockDBResponse.data,
      isLoading: false,
      isPending: false,
    };
  } else {
    return {
      data: undefined,
      isLoading: false,
      isPending: false,
      isError: false,
    };
  }
});

describe("DBConfig Page test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders DBConfig with the correct configurations", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );
    expect(
      screen.getByRole("heading", { name: /db configuration/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add db config/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /psql test/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /ddb test/i })
    ).toBeInTheDocument();
    // does not render the default databases
    expect(
      await screen.queryByRole("heading", { name: /default sqlite/i })
    ).toBeNull();
    expect(
      await screen.queryByRole("heading", { name: /default h2/i })
    ).toBeNull();
    expect(
      await screen.queryByRole("heading", { name: /default duckdb/i })
    ).toBeNull();
    // displays the pagination correctly
    expect(screen.getByRole("button", { name: /page 1/i })).toBeInTheDocument();
  });

  it("Calls the getDBConfigs API when the page is rendered", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );
    expect(useQuery).toHaveBeenCalled();
  });

  it("Displays the DBMenu when a DBConfig is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const psqlConfigCard = screen.getByRole("heading", {
      name: /psql test/i,
    }).parentElement;
    const moreButtonPSQL = within(psqlConfigCard!).getByRole("button", {
      name: /more/i,
    });
    await userEvent.click(moreButtonPSQL);
    expect(screen.getByRole("menuitem", { name: /edit/i })).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: /delete/i })
    ).toBeInTheDocument();
  });

  it("Displays the EditDBModal when edit menu item is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const psqlConfigCard = screen.getByRole("heading", {
      name: /psql test/i,
    }).parentElement;
    const moreButtonPSQL = within(psqlConfigCard!).getByRole("button", {
      name: /more/i,
    });
    await userEvent.click(moreButtonPSQL);
    const editButton = screen.getByRole("menuitem", { name: /edit/i });
    await userEvent.click(editButton);
    expect(
      screen.getByRole("heading", { name: /edit db config/i })
    ).toBeInTheDocument();
  });

  it("Displays the EditDBModal (add mode) when add DB config button clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );
    const addDBConfigButton = screen.getByRole("button", {
      name: /add db config/i,
    });
    await userEvent.click(addDBConfigButton);
    expect(
      screen.getByRole("heading", { name: /add db config/i })
    ).toBeInTheDocument();
  });

  it("Calls the deleteDBConfigMutation when delete button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );
    const psqlConfigCard = screen.getByRole("heading", {
      name: /psql test/i,
    }).parentElement;
    const moreButtonPSQL = within(psqlConfigCard!).getByRole("button", {
      name: /more/i,
    });
    await userEvent.click(moreButtonPSQL);
    const deleteButton = screen.getByRole("menuitem", { name: /delete/i });
    await userEvent.click(deleteButton);
    expect(mockDeleteDBMutation.mutate).toHaveBeenCalledWith(12);
  });

  it("Calls the editDBConfigMutation when save button is clicked inside the modal", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <DBConfiguration />
        </QueryClientProvider>
      </NotificationProvider>
    );
    const psqlConfigCard = screen.getByRole("heading", {
      name: /psql test/i,
    }).parentElement;
    const moreButtonPSQL = within(psqlConfigCard!).getByRole("button", {
      name: /more/i,
    });
    await userEvent.click(moreButtonPSQL);
    const editButton = screen.getByRole("menuitem", { name: /edit/i });
    await userEvent.click(editButton);
    const hostnameTextField = screen.getByRole("textbox", {
      name: /hostname\/filename/i,
    });
    await userEvent.clear(hostnameTextField);
    await userEvent.type(hostnameTextField, "localhost1");
    const saveButton = screen.getByRole("button", { name: /save/i });
    expect(saveButton).not.toBeDisabled();

    await userEvent.click(saveButton);
    expect(mockEditDBMutation.mutate).toHaveBeenCalledWith({
      dbConfigId: 12,
      editedDbConfig: {
        databaseId: 12,
        title: "PSQL Test",
        dbms: "postgres",
        hostname: "localhost1",
        port: "5432",
        username: "postgres",
        password: "postgres",
      },
    });
  });
});
