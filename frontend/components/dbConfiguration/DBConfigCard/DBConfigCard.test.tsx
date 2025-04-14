import { render, screen } from "@testing-library/react";
import DBConfigCard from "./DBConfigCard";
import { DatabaseType, DBMS } from "@/types";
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

describe("DBConfigCard test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the configuration card correctly", async () => {
    render(
      <DBConfigCard
        database={mockDB}
        handleDBMenuOpen={jest.fn()}
        setSelectedDB={jest.fn()}
      />
    );
    expect(
      screen.getByRole("heading", { name: /postgres v1/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /more/i })).toBeInTheDocument();
    expect(screen.getByText(/dbms/i)).toBeInTheDocument();
    expect(screen.getByText("postgres")).toBeInTheDocument();
    expect(screen.getByText("host")).toBeInTheDocument();
    expect(screen.getByText(/localhost/i)).toBeInTheDocument();
    expect(screen.getByText(/port/i)).toBeInTheDocument();
    expect(screen.getByText(/5432/i)).toBeInTheDocument();
  });

  it("Calls handleDBMenuClose when the more button is clicked", async () => {
    const handleDBMenuOpen = jest.fn();
    render(
      <DBConfigCard
        database={mockDB}
        handleDBMenuOpen={handleDBMenuOpen}
        setSelectedDB={jest.fn()}
      />
    );
    const moreButton = screen.getByRole("button", { name: /more/i });
    await userEvent.click(moreButton);
    expect(handleDBMenuOpen).toHaveBeenCalled();
  });
});
