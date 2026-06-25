import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render } from "@testing-library/react";
import { ProjectPage } from "./ProjectPage";
import { ThemeProvider } from "../theme";
import { resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Project page", () => {
  it("shows the project and its invoices", () => {
    const { getByText, getAllByText } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/projects/p-vale-catalog"]}>
          <Routes>
            <Route path="/projects/:id" element={<ProjectPage />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>,
    );
    expect(getAllByText("Vale catalog 26").length).toBeGreaterThan(0);
    expect(getByText("INV-2602")).toBeInTheDocument();
    expect(getByText("INV-2606")).toBeInTheDocument();
    expect(getByText("Budget")).toBeInTheDocument();
    expect(getByText("Billed")).toBeInTheDocument();
  });

  it("shows a missing state", () => {
    const { getByText } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/projects/nope"]}>
          <Routes>
            <Route path="/projects/:id" element={<ProjectPage />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>,
    );
    expect(getByText("Cannot find that project")).toBeInTheDocument();
  });
});
