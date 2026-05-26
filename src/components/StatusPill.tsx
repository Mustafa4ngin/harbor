import type { ReactNode } from "react";
import type { ClientStatus, InvoiceStatus, ProjectStatus } from "../types";
import { cn } from "../util";

const clientLook: Record<ClientStatus, string> = {
  active: "bg-tide/12 text-tide-deep dark:text-tide",
  paused: "bg-clay/20 text-[#7a5218] dark:text-clay",
  archived: "bg-sand-3 text-mute",
};

const projectLook: Record<ProjectStatus, string> = {
  active: "bg-tide/12 text-tide-deep dark:text-tide",
  "on-hold": "bg-clay/20 text-[#7a5218] dark:text-clay",
  completed: "bg-sand-3 text-mute",
};

const invoiceLook: Record<InvoiceStatus, string> = {
  draft: "bg-sand-3 text-mute",
  sent: "bg-clay/20 text-[#7a5218] dark:text-clay",
  paid: "bg-tide/12 text-tide-deep dark:text-tide",
};

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ClientPill({ status }: { status: ClientStatus }) {
  return <Pill className={clientLook[status]}>{status}</Pill>;
}

export function ProjectPill({ status }: { status: ProjectStatus }) {
  return (
    <Pill className={projectLook[status]}>
      {status === "on-hold" ? "on hold" : status}
    </Pill>
  );
}

export function InvoicePill({ status }: { status: InvoiceStatus }) {
  return <Pill className={invoiceLook[status]}>{status}</Pill>;
}

export function OverdueMark() {
  return <span className="text-[11px] font-medium text-rust">Overdue</span>;
}
