import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { TEST_STATUS, DBMS } from "@/types";
import { render, waitFor, screen } from "@testing-library/react";
import BugTracker from "./page";
import { NotificationProvider } from "@/context/NotificationContext";
import React from "react";
import userEvent from "@testing-library/user-event";

// mock the useRouter hook
const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    prefetch: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams([]),
  usePathname: () => "/bug_tracker",
}));

const mockBugResponse = {
  success: true,
  data: [
    {
      bugId: 1,
      bugTitle: null,
      testId: 1,
      testTitle: "Duck DB Test",
      isActive: true,
      label: null,
      severity: null,
      test: {
        testId: 1,
        testName: "Duck DB Test",
        startTime: 1743005465,
        endTime: 1743005472,
        status: TEST_STATUS.COMPLETED,
        numSuccessfulActions: 0,
        numUnsuccessfulActions: 0,
        numBugs: 10,
        oracle: "NOREC",
        database: {
          databaseId: -1,
          title: "Default DuckDB",
          dbms: DBMS.duckdb,
          hostname: "",
          port: "",
          username: "",
          password: "",
        },
        numThreads: 8,
        timeoutSeconds: -1,
        numTries: 10,
        randomSeed: -1,
      },
    },
    {
      bugId: 2,
      bugTitle: null,
      testId: 2,
      testTitle: "Postgres Test",
      isActive: false,
      label: null,
      severity: null,
      test: {
        testId: 2,
        testName: "Postgres Test",
        startTime: 1743005465,
        endTime: 1743005472,
        status: TEST_STATUS.COMPLETED,
        numSuccessfulActions: 0,
        numUnsuccessfulActions: 0,
        numBugs: 10,
        oracle: "TLP",
        database: {
          databaseId: -1,
          title: "Default Postgres",
          dbms: DBMS.postgres,
          hostname: "",
          port: "",
          username: "",
          password: "",
        },
        numThreads: 16,
        timeoutSeconds: -1,
        numTries: 10,
        randomSeed: -1,
      },
    },
  ],
  message: "Bugs fetched successfully",
};

const mockLabelResponse = {
  success: true,
  data: [
    {
      labelId: 1,
      color: "#D9012E",
      description: "Mock description 1",
      value: "Mock title 1",
    },
    {
      labelId: 2,
      color: "#D9012E",
      description: "Mock description 2",
      value: "Mock title 2",
    },
  ],
  message: "Labels fetched successfully",
};

const queryClient = new QueryClient();

const mockEditBugMutation = {
  mutate: jest.fn(),
};

const mockDeleteBugMutation = {
  mutate: jest.fn(),
};

jest.mock("@tanstack/react-query", () => ({
  ...jest.requireActual("@tanstack/react-query"),
  useQuery: jest.fn(),
  useMutation: jest.fn((opts) => {
    if (opts?.mutationFn?.name === "deleteBug") {
      return mockDeleteBugMutation;
    } else if (opts?.mutationFn?.name === "editBug") {
      return mockEditBugMutation;
    }
    return {
      mutate: jest.fn(),
    };
  }),
}));

(useQuery as jest.Mock).mockImplementation(({ queryKey }) => {
  if (queryKey[0] === "getAllBugs") {
    return {
      data: mockBugResponse.data,
      isLoading: false,
      isPending: false,
    };
  } else if (queryKey[0] === "getAllLabels") {
    return {
      data: mockLabelResponse.data,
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

describe("BugTracker Page test", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Renders bug tracker page with fetched bugs from API", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );
    // check page header and button is rendered
    expect(
      screen.getByRole("heading", { name: /bug tracker/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /manage labels/i })
    ).toBeInTheDocument();
    await waitFor(() => {
      // check active and resolved tabs are rendered
      expect(screen.getByRole("tab", { name: /active/i }));
      expect(screen.getByRole("tab", { name: /resolved/i }));
      // check that bug with status "active" is rendered
      expect(screen.getByText(/duck db test/i)).toBeInTheDocument();
      expect(screen.getByRole("cell", { name: /active/i })).toBeInTheDocument();
      // should display 2 view buttons
      expect(screen.getByRole("button", { name: /view/i })).toBeInTheDocument();
    });
  });

  it("Displays bug with status resolved when resolved tab is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );
    await waitFor(() => {
      const resolvedTab = screen.getByRole("tab", { name: /resolved/i });
      userEvent.click(resolvedTab);
      expect(screen.getByText(/postgres test/i)).toBeInTheDocument();
      expect(
        screen.getByRole("cell", { name: /resolved/i })
      ).toBeInTheDocument();
      // should display 2 view buttons
      expect(screen.getByRole("button", { name: /view/i })).toBeInTheDocument();
    });
  });

  it("Displays ManageLabelsModal when the Manage Labels button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const manageLabelsButton = screen.getByRole("button", {
      name: /manage labels/i,
    });
    await userEvent.click(manageLabelsButton);
    // check if manage label modal appears
    expect(
      screen.getByRole("heading", { name: /manage labels/i })
    ).toBeInTheDocument();
  });

  it("Displays BugMenu when the option button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const moreButton = screen.getByRole("button", {
      name: /more/i,
      hidden: true,
    });
    await userEvent.click(moreButton);
    // check if BugMenu appears
    expect(screen.getByRole("menuitem", { name: /edit/i })).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: /delete/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /mark resolved/i })
    ).toBeInTheDocument();
  });

  it("Displays EditBugModal when the edit bug button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const moreButton = screen.getByRole("button", {
      name: /more/i,
      hidden: true,
    });
    await userEvent.click(moreButton);
    const editButton = screen.getByRole("menuitem", { name: /edit/i });
    await userEvent.click(editButton);
    expect(
      screen.getByRole("heading", { name: /edit bug/i })
    ).toBeInTheDocument();
  });

  it("Displays number of bugs selected and delete button when a bug row is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const bugRow = screen.getByText(/duck db test/i);
    await userEvent.click(bugRow);
    expect(screen.getByText(/1 bugs selected/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /delete/i })).toBeInTheDocument();
  });

  it("Calls the deleteBugMutation when delete button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const moreButton = screen.getByRole("button", {
      name: /more/i,
      hidden: true,
    });
    await userEvent.click(moreButton);
    const deleteButton = screen.getByRole("menuitem", { name: /delete/i });
    await userEvent.click(deleteButton);
    // should be called with bugId 1
    expect(mockDeleteBugMutation.mutate).toHaveBeenCalledWith(1);
  });

  it("Calls the editBugMutation when 'Mark as resolved' is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );

    const moreButton = screen.getByRole("button", {
      name: /more/i,
      hidden: true,
    });
    await userEvent.click(moreButton);
    const markResolvedButton = screen.getByRole("button", {
      name: /mark resolved/i,
    });
    await userEvent.click(markResolvedButton);
    // should be called with bugId 1
    const selectedBug = mockBugResponse.data[0];
    expect(mockEditBugMutation.mutate).toHaveBeenCalledWith({
      bugId: 1,
      editedBug: {
        ...selectedBug,
        isActive: selectedBug.isActive ? false : true,
      },
    });
  });

  it("Navigates to the correct BugAnalysis page when the view button is clicked", async () => {
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );
    const viewButton = screen.getByRole("button", { name: /view/i });
    await userEvent.click(viewButton);
    expect(mockPush).toHaveBeenCalledWith("/bug_tracker/1");
  });

  it("Displays empty state when no bugs are returned", async () => {
    (useQuery as jest.Mock).mockImplementationOnce(({ queryKey }) => {
      if (queryKey[0] === "getAllBugs") {
        return {
          data: [],
          isLoading: false,
          isPending: false,
        };
      }
    });
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <BugTracker />
        </QueryClientProvider>
      </NotificationProvider>
    );
    expect(screen.getByText(/no bugs detected/i)).toBeInTheDocument();
    expect(
      screen.getByText(/sqlancer did not find any bugs/i)
    ).toBeInTheDocument();
  });
});
