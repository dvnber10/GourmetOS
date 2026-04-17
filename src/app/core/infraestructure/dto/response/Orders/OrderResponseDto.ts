export interface OrderResponseDto {
  id: number;
  tableId: number;
  tableNumber: number;
  status: number; // Coincide con el Enum del Back
  total: number;
  createdAt: string;
  confirmedAt: string | null;
  readyAt: string | null;
  completedAt: string | null;
  estimatedPreparationMinutes: number | null;
  items: OrderItemDto[];
}

export interface OrderItemDto {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}