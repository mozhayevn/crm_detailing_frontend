export type WorkBaySlot = {
  id: string;
  bay: string;
  orderId: string;
  client: string;
  from: string;
  to: string;
  status: "booked" | "in_progress" | "free";
};

export const MOCK_WORK_BAY_SLOTS: WorkBaySlot[] = [
  { id: "WB-1", bay: "Bay A", orderId: "ORD-1001", client: "John Carter", from: "09:00", to: "11:00", status: "booked" },
  { id: "WB-2", bay: "Bay B", orderId: "ORD-1002", client: "Alice Brown", from: "10:00", to: "13:00", status: "in_progress" },
  { id: "WB-3", bay: "Bay C", orderId: "-", client: "-", from: "13:00", to: "15:00", status: "free" }
];