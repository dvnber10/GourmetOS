export interface PaymentEntity {
  id: number;
  orderId: number;
  finalTotal: number;
  tax: number;
  netAmount: number;
  paymentDate: Date;
  methodUsed: string;
  isConfirmed: boolean;
}