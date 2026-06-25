import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Projects } from "./Projects";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Projects page", () => {
  it("filters by client", async () => {
    const user = userEvent.setup();
    const { getByDisplayValue, queryByText, getByText } = renderApp(<Projects />);
    expect(getByText("Vale catalog 26")).toBeInTheDocument();
    expect(getByText("Copperline shop")).toBeInTheDocument();
    await user.selectOptions(getByDisplayValue("All clients"), "c-mateo");
    expect(queryByText("Vale catalog 26")).not.toBeInTheDocument();
    expect(getByText("Copperline shop")).toBeInTheDocument();
  });

  it("finds a project by its name", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderApp(<Projects />);
    await user.type(getByPlaceholderText("Search projects"), "catalog");
    expect(getByText("Vale catalog 26")).toBeInTheDocument();
    expect(queryByText("Copperline shop")).not.toBeInTheDocument();
  });
});
