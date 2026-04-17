export interface OrderRequestDto {
  tableId: number;
  tableNumber: number;
  items: OrderItemRequest[];
}

export interface OrderItemRequest {
  productId: number;
  quantity: number;
}