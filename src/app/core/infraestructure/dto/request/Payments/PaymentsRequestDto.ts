export interface PaymentMethodsResponseDto {
  supportedMethods: string[];
}

export interface PaymentOrderResponseDto {
  id: number;
  orderId: number;
  amount: number;
  method: string;
  status: string;
  createdAt: string;
  subtotal: number;
  iva: number;
  total: number;
}

export interface PaymentRequestDto {
  method: string;
}