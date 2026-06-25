import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Settings } from "./Settings";
import { renderApp, resetStore } from "../test/render";
import { useDesk } from "../store";

beforeEach(() => {
  resetStore();
});

describe("Settings", () => {
  it("saves the studio name", async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText } = renderApp(<Settings />);
    const studio = getByLabelText("Studio");
    await user.clear(studio);
    await user.type(studio, "North Room");
    await user.click(getByText("Save"));
    expect(useDesk.getState().profile.studio).toBe("North Room");
  });
});
