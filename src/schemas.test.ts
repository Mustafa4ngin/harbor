import { describe, expect, it } from "vitest";
import { clientSchema, invoiceSchema, profileSchema, projectSchema } from "./schemas";

describe("schemas", () => {
  it("accepts a normal client", () => {
    const parsed = clientSchema.parse({
      name: "Leah",
      company: "Vale",
      email: "leah@valepress.co",
      status: "active",
      rate: 90,
    });
    expect(parsed.name).toBe("Leah");
  });

  it("rejects a project without a client", () => {
    const result = projectSchema.safeParse({
      clientId: "",
      name: "Thing",
      summary: "",
      status: "active",
      dueDate: "",
    });
    expect(result.success).toBe(false);
  });

  it("needs at least one invoice line", () => {
    const result = invoiceSchema.safeParse({
      clientId: "c-leah",
      projectId: "",
      status: "draft",
      issuedOn: "2026-06-01",
      dueOn: "2026-06-14",
      notes: "",
      items: [],
    });
    expect(result.success).toBe(false);
  });

  it("wants a studio name on the profile", () => {
    const result = profileSchema.safeParse({
      name: "Mustafa",
      studio: "",
      email: "hello@harbor.work",
      currency: "USD",
    });
    expect(result.success).toBe(false);
  });
});
