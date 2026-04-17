import { inject, Injectable } from "@angular/core";
import { PAYMENT_TOKEN } from "../../tokens/payment.token";
import { PaymentRequestDto } from "../../../infraestructure/dto/request/Payments/PaymentsRequestDto";

@Injectable({
    providedIn: 'root'
})
export class ProcessPaymentUseCase {
    private paymentService = inject(PAYMENT_TOKEN);
    execute(orderId: number, payment: PaymentRequestDto) {
        return this.paymentService.ProcessPayment(orderId, payment);
    }
}