import type { OrderListItemDto, OrderRow, OrderStatus } from "@/features/orders-list/model/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

const API_STATUS_TO_ORDER_STATUS: Record<string, OrderStatus> = {
  new: "new",
  in_progress: "in_progress",
  ready: "ready",
  completed: "completed",
  cancelled: "cancelled",
  canceled: "cancelled", // нормализация американского варианта
  done: "completed",     // если иногда приходит done
};

export function mapStatus(raw: string): OrderStatus {
  return API_STATUS_TO_ORDER_STATUS[raw] ?? "new";
}

function mapDto(dto: OrderListItemDto): OrderRow {
  return {
    id: `ORD-${dto.id}`, // <= обязательно backticks
    client: dto.client_name,
    status: mapStatus(dto.status),
    total: Number(dto.final_price ?? 0),
  };
}

export async function getOrders(): Promise<OrderRow[]> {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to load orders (${res.status})`);
  }

  const data = (await res.json()) as OrderListItemDto[];
  console.log("orders raw ids:", data.map((x) => x.id));
  console.log("orders mapped ids:", data.map((x) => `ORD-${x.id}`));
  return data.map(mapDto);
}