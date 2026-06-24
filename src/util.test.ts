import { describe, expect, it } from "vitest";
import {
  billedTotal,
  invoiceActivityText,
  invoiceTotal,
  isOverdue,
  lineTotal,
  matchClient,
  matchInvoice,
  money,
  nextInvoiceNumber,
  prettyDate,
  round2,
} from "./util";

describe("money helpers", () => {
  it("rounds the usual float junk", () => {
    expect(round2(0.1 + 0.2)).toBe(0.3);
    expect(round2(19.999)).toBe(20);
  });

  it("totals a line and a whole invoice", () => {
    const items = [
      { id: "a", description: "Build", qty: 1, rate: 2400 },
      { id: "b", description: "Edits", qty: 3, rate: 90 },
    ];
    expect(lineTotal(items[1])).toBe(270);
    expect(invoiceTotal({ items })).toBe(2670);
  });

  it("formats usd", () => {
    expect(money(2670)).toBe("$2,670.00");
  });

  it("sums sent and paid only", () => {
    const rows = [
      { status: "paid" as const, items: [{ id: "a", description: "A", qty: 1, rate: 2400 }] },
      { status: "draft" as const, items: [{ id: "b", description: "B", qty: 1, rate: 4000 }] },
      { status: "sent" as const, items: [{ id: "c", description: "C", qty: 1, rate: 1800 }] },
    ];
    expect(billedTotal(rows)).toBe(4200);
  });
});

describe("nextInvoiceNumber", () => {
  it("starts a year at 001", () => {
    expect(nextInvoiceNumber([], new Date("2026-05-02"))).toBe("INV-26001");
  });

  it("bumps the highest number for that year", () => {
    const n = nextInvoiceNumber(
      [{ number: "INV-26001" }, { number: "INV-26007" }, { number: "INV-25099" }],
      new Date("2026-07-01"),
    );
    expect(n).toBe("INV-26008");
  });
});

describe("matchClient", () => {
  const leah = {
    id: "1",
    name: "Leah Holm",
    company: "Vale Press",
    email: "leah@valepress.co",
    status: "active" as const,
    pinned: true,
    rate: 90,
    createdAt: "2025-10-14T09:20:00.000Z",
  };

  it("matches name, company or email", () => {
    expect(matchClient(leah, "vale")).toBe(true);
    expect(matchClient(leah, "HOLM")).toBe(true);
    expect(matchClient(leah, "valepress.co")).toBe(true);
    expect(matchClient(leah, "kindling")).toBe(false);
  });

  it("empty query matches everyone", () => {
    expect(matchClient(leah, "  ")).toBe(true);
  });
});

describe("matchInvoice", () => {
  const leah = {
    id: "c-leah",
    name: "Leah Holm",
    company: "Vale Press",
    email: "leah@valepress.co",
    status: "active" as const,
    pinned: true,
    rate: 90,
    createdAt: "2025-10-14T09:20:00.000Z",
  };
  const inv = {
    id: "i-2602",
    number: "INV-2602",
    clientId: "c-leah",
    projectId: "p-vale-catalog",
    status: "paid" as const,
    issuedOn: "2026-04-08",
    dueOn: "2026-04-22",
    items: [{ id: "li-3", description: "Catalog deposit", qty: 1, rate: 2400 }],
    notes: "",
    createdAt: "2026-04-08T09:30:00.000Z",
  };

  it("finds by number or client email", () => {
    expect(matchInvoice(inv, leah, "INV-2602")).toBe(true);
    expect(matchInvoice(inv, leah, "valepress.co")).toBe(true);
    expect(matchInvoice(inv, leah, "kindling")).toBe(false);
  });
});

describe("prettyDate", () => {
  it("falls back when empty", () => {
    expect(prettyDate(null)).toBe("—");
  });

  it("formats an iso day", () => {
    expect(prettyDate("2026-05-18")).toMatch(/18/);
    expect(prettyDate("2026-05-18")).toMatch(/May/);
  });
});

describe("isOverdue", () => {
  it("only flags sent invoices past due", () => {
    expect(isOverdue({ status: "sent", dueOn: "2026-06-01" }, new Date("2026-08-17"))).toBe(true);
    expect(isOverdue({ status: "draft", dueOn: "2026-06-01" }, new Date("2026-08-17"))).toBe(false);
    expect(isOverdue({ status: "sent", dueOn: "2026-08-30" }, new Date("2026-08-17"))).toBe(false);
  });
});

describe("invoiceActivityText", () => {
  const client = { name: "Mateo Ruiz", company: "Copperline" };

  it("names sent, paid and drafted the same way the book already does", () => {
    expect(invoiceActivityText("sent", "INV-2603", client)).toBe("Sent INV-2603 to Copperline");
    expect(invoiceActivityText("paid", "INV-2602", client)).toBe("INV-2602 marked paid");
    expect(invoiceActivityText("draft", "INV-2606", { name: "Leah Holm", company: "Vale Press" })).toBe(
      "Drafted INV-2606 for Vale Press",
    );
  });
});
