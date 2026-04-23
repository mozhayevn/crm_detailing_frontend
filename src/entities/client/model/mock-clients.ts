export type ClientRow = {
  id: string;
  fullName: string;
  phone: string;
  lastOrderId: string;
  totalSpent: number;
};

export const MOCK_CLIENTS: ClientRow[] = [
  { id: "CL-1001", fullName: "John Carter", phone: "+7 701 111 22 33", lastOrderId: "ORD-1001", totalSpent: 520000 },
  { id: "CL-1002", fullName: "Alice Brown", phone: "+7 701 444 55 66", lastOrderId: "ORD-1002", totalSpent: 840000 },
  { id: "CL-1003", fullName: "Mike Stone", phone: "+7 701 777 88 99", lastOrderId: "ORD-1003", totalSpent: 310000 }
];