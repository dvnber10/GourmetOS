// src/app/core/domain/entitys/comanda.entity.ts
export interface ComandaRequestDto {
  id: number;
  orderId: number;
  tableId: number;
  tableNumber?: number; // Si el back no lo envía, lo manejamos como opcional
  status: string;
  createdAt: string;
  confirmedAt: string | null;
  readyAt: string | null;
  servedAt: string | null;
  items: ComandaRequestDtoItem[];
}

export interface ComandaRequestDtoItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}