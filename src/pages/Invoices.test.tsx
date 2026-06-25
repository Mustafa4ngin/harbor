import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Invoices } from "./Invoices";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Invoices page", () => {
  it("filters by status", async () => {
    const user = userEvent.setup();
    const { getByDisplayValue, getByText, queryByText } = renderApp(<Invoices />);
    expect(getByText("INV-2602")).toBeInTheDocument();
    expect(getByText("INV-2605")).toBeInTheDocument();
    await user.selectOptions(getByDisplayValue("All statuses"), "paid");
    expect(getByText("INV-2602")).toBeInTheDocument();
    expect(queryByText("INV-2605")).not.toBeInTheDocument();
  });

  it("finds an invoice by number", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderApp(<Invoices />);
    await user.type(getByPlaceholderText("Search number or client"), "INV-2604");
    expect(getByText("INV-2604")).toBeInTheDocument();
    expect(queryByText("INV-2602")).not.toBeInTheDocument();
  });
});
