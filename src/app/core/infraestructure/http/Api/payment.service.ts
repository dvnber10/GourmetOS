import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../../environments/environment.development";
import { PaymentEntity } from "../../../domain/entitys/payment.entity";
import { IPayment } from "../../../domain/interfaces/ICrud";
import { PaymentRequestDto } from "../../dto/request/Payments/PaymentsRequestDto";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class PaymentHttpService implements IPayment<PaymentRequestDto, PaymentEntity> {
    private readonly apiUrl = `${environment.apiUrl}/Payments`;
    private http = inject(HttpClient);
    GetPaymentMethods(): Observable<string[]> {
        return this.http.get<string[]>(`${this.apiUrl}/methods`);
    }
    ProcessPayment(orderId: number, paymentData: PaymentRequestDto): Observable<PaymentEntity> {
        return this.http.post<PaymentEntity>(`${this.apiUrl}/table/${orderId}`, paymentData);
    }

}