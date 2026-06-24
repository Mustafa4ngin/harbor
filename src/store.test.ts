import { beforeEach, describe, expect, it } from "vitest";
import { useDesk } from "./store";
import { emptyStore, resetStore } from "./test/render";
import { invoiceTotal } from "./util";

beforeEach(() => {
  resetStore();
});

describe("desk store", () => {
  it("starts with the usual clients", () => {
    expect(useDesk.getState().clients.length).toBeGreaterThan(3);
    expect(useDesk.getState().clients.some((c) => c.name === "Leah Holm")).toBe(true);
  });

  it("adds a client and writes an activity row", () => {
    const id = useDesk.getState().addClient({
      name: "Ivo Kranj",
      company: "",
      email: "ivo@kranj.si",
      status: "active",
      rate: 70,
    });
    const state = useDesk.getState();
    expect(state.clients[0].id).toBe(id);
    expect(state.activity[0].text).toMatch(/Ivo Kranj/);
  });

  it("pins and unpins", () => {
    const leah = useDesk.getState().clients.find((c) => c.id === "c-leah")!;
    expect(leah.pinned).toBe(true);
    useDesk.getState().togglePin("c-leah");
    expect(useDesk.getState().clients.find((c) => c.id === "c-leah")?.pinned).toBe(false);
  });

  it("creates an invoice with the next number", () => {
    const id = useDesk.getState().addInvoice({
      clientId: "c-leah",
      projectId: "p-vale-catalog",
      status: "draft",
      issuedOn: "2026-06-10",
      dueOn: "2026-06-24",
      notes: "",
      items: [{ id: "x", description: "Extra pass", qty: 2, rate: 150 }],
    });
    const inv = useDesk.getState().invoices.find((i) => i.id === id)!;
    expect(inv.number).toBe("INV-26011");
    expect(invoiceTotal(inv)).toBe(300);
  });

  it("marks an invoice paid and logs it", () => {
    useDesk.getState().setInvoiceStatus("i-2603", "paid");
    expect(useDesk.getState().invoices.find((i) => i.id === "i-2603")?.status).toBe("paid");
    expect(useDesk.getState().activity[0].text).toMatch(/INV-2603 marked paid/);
  });

  it("removing a client takes their projects and invoices", () => {
    useDesk.getState().removeClient("c-leah");
    const s = useDesk.getState();
    expect(s.clients.find((c) => c.id === "c-leah")).toBeUndefined();
    expect(s.projects.some((p) => p.clientId === "c-leah")).toBe(false);
    expect(s.invoices.some((i) => i.clientId === "c-leah")).toBe(false);
  });

  it("unlinks invoices when a project is removed", () => {
    useDesk.getState().removeProject("p-copper-shop");
    const inv = useDesk.getState().invoices.find((i) => i.id === "i-2603")!;
    expect(inv.projectId).toBeNull();
    expect(useDesk.getState().projects.find((p) => p.id === "p-copper-shop")).toBeUndefined();
  });

  it("resetWorkspace wipes everything", () => {
    emptyStore();
    expect(useDesk.getState().clients).toHaveLength(0);
    expect(useDesk.getState().invoices).toHaveLength(0);
  });

  it("saves profile fields", () => {
    useDesk.getState().updateProfile({ studio: "North Room", currency: "EUR" });
    expect(useDesk.getState().profile.studio).toBe("North Room");
    expect(useDesk.getState().profile.currency).toBe("EUR");
  });
});
