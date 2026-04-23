export type OrderStatus = "new" | "in_progress" | "ready" | "completed" | "cancelled";

export type OrderRow = {
  id: string;
  client: string;
  status: OrderStatus;
  total: number;
};

// DTO с backend (пример; подправь под свой реальный контракт)
export type OrderListItemDto = {
  id: number;
  client_name: string;
  status: string;
  final_price: number | null;
};