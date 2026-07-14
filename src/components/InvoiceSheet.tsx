import type { Client, Invoice, Profile, Project } from "../types";
import { invoiceTotal, lineTotal, money } from "../util";

export function InvoiceSheet({
  invoice,
  client,
  project,
  profile,
}: {
  invoice: Invoice;
  client: Client | undefined;
  project: Project | undefined;
  profile: Profile;
}) {
  const total = invoiceTotal(invoice);

  return (
    <article className="print-sheet mx-auto w-full max-w-[720px] rounded-sm border border-line bg-white px-8 py-10 text-[#1a1f24] shadow-sm sm:px-12">
      <header className="flex items-start justify-between gap-6 border-b border-[#d5cfc3] pb-6">
        <div>
          <p className="font-serif text-3xl">{profile.studio}</p>
          <p className="mt-1 text-sm text-[#667078]">{profile.name}</p>
          <p className="text-sm text-[#667078]">{profile.email}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#667078]">
            Invoice
          </p>
          <p className="mt-1 font-serif text-2xl">{invoice.number}</p>
          <p className="mt-2 text-xs uppercase tracking-wide text-[#667078]">{invoice.status}</p>
        </div>
      </header>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[#667078]">Bill to</p>
          <p className="mt-1 font-medium">{client?.company || client?.name || "—"}</p>
          {client?.company ? <p className="text-sm">{client.name}</p> : null}
          <p className="text-sm text-[#667078]">{client?.email}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-sm">
            <span className="text-[#667078]">Issued </span>
            {invoice.issuedOn}
          </p>
          <p className="text-sm">
            <span className="text-[#667078]">Due </span>
            {invoice.dueOn}
          </p>
          {project ? (
            <p className="mt-2 text-sm">
              <span className="text-[#667078]">Project </span>
              {project.name}
            </p>
          ) : null}
        </div>
      </div>

      <table className="mt-10 w-full text-sm">
        <thead>
          <tr className="border-b border-[#d5cfc3] text-left text-xs uppercase tracking-wide text-[#667078]">
            <th className="pb-2 font-medium">Description</th>
            <th className="pb-2 text-right font-medium">Qty</th>
            <th className="pb-2 text-right font-medium">Rate</th>
            <th className="pb-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-[#eeeae2]">
              <td className="py-3">{item.description}</td>
              <td className="py-3 text-right tabular-nums">{item.qty}</td>
              <td className="py-3 text-right tabular-nums">{money(item.rate, profile.currency)}</td>
              <td className="py-3 text-right tabular-nums">
                {money(lineTotal(item), profile.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex justify-end">
        <div className="w-56">
          <div className="flex items-baseline justify-between border-t border-[#1a1f24] pt-3">
            <span className="text-sm text-[#667078]">Total</span>
            <span className="font-serif text-2xl">{money(total, profile.currency)}</span>
          </div>
        </div>
      </div>

      {invoice.notes ? (
        <p className="mt-10 max-w-md text-sm text-[#667078]">{invoice.notes}</p>
      ) : null}

      <p className="mt-16 text-xs text-[#667078]">
        Payable to {profile.name}. Print from the browser if you need a copy.
      </p>
    </article>
  );
}
