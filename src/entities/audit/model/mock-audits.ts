export type AuditEventType =
  | "order_created"
  | "order_updated"
  | "status_changed"
  | "pricing_applied"
  | "pricing_unlocked";

export type AuditEvent = {
  id: string;
  actor: string;
  type: AuditEventType;
  orderId: string;
  at: string;
  note?: string;
};

export const MOCK_AUDITS: AuditEvent[] = [
  { id: "AE-1", actor: "manager@crm", type: "order_created", orderId: "ORD-1001", at: "2026-04-20 09:12" },
  { id: "AE-2", actor: "operator@crm", type: "status_changed", orderId: "ORD-1001", at: "2026-04-20 10:05", note: "new -> in_progress" },
  { id: "AE-3", actor: "pricing@crm", type: "pricing_applied", orderId: "ORD-1002", at: "2026-04-20 11:40" },
  { id: "AE-4", actor: "admin@crm", type: "pricing_unlocked", orderId: "ORD-1002", at: "2026-04-20 12:02", note: "Reason: client approved discount" }
];