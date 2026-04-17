import { inject, Injectable } from "@angular/core";
import { PAYMENT_TOKEN } from "../../tokens/payment.token";

@Injectable({
    providedIn: 'root'
})
export class GetMethodsUseCase {
    private paymentService = inject(PAYMENT_TOKEN);
    execute() {
        return this.paymentService.GetPaymentMethods();
    }
}