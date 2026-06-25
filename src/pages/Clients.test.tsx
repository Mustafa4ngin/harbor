import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Clients } from "./Clients";
import { emptyStore, renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Clients page", () => {
  it("filters by search", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, queryByText, getByText } = renderApp(<Clients />);
    expect(getByText("Leah Holm")).toBeInTheDocument();
    await user.type(getByPlaceholderText("Search name, company, email"), "kindling");
    expect(queryByText("Leah Holm")).not.toBeInTheDocument();
    expect(getByText("Theo Marlow")).toBeInTheDocument();
  });

  it("finds a client by email", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderApp(<Clients />);
    await user.type(getByPlaceholderText("Search name, company, email"), "valepress.co");
    expect(getByText("Leah Holm")).toBeInTheDocument();
    expect(queryByText("Jonah Pike")).not.toBeInTheDocument();
  });

  it("shows an empty state when nothing matches", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText } = renderApp(<Clients />);
    await user.type(getByPlaceholderText("Search name, company, email"), "zzzz-nope");
    expect(getByText("Nothing matches")).toBeInTheDocument();
  });

  it("shows the first-run empty state", () => {
    emptyStore();
    const { getByText } = renderApp(<Clients />);
    expect(getByText("No clients yet")).toBeInTheDocument();
    expect(getByText("Add a client")).toBeInTheDocument();
  });

  it("opens the new client form", async () => {
    const user = userEvent.setup();
    const { getAllByText, getByLabelText } = renderApp(<Clients />);
    await user.click(getAllByText("New")[0]);
    expect(getByLabelText("Name")).toBeInTheDocument();
    expect(getByLabelText("Email")).toBeInTheDocument();
  });

  it("filters pinned only", async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = renderApp(<Clients />);
    await user.click(getByText("Pinned"));
    expect(getByText("Leah Holm")).toBeInTheDocument();
    expect(getByText("Jonah Pike")).toBeInTheDocument();
    expect(queryByText("Priya Nair")).not.toBeInTheDocument();
  });
});
