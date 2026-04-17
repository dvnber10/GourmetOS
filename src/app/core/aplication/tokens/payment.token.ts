import { InjectionToken } from "@angular/core";
import { IPayment } from "../../domain/interfaces/ICrud";
import { PaymentRequestDto } from "../../infraestructure/dto/request/Payments/PaymentsRequestDto";
import { PaymentEntity } from "../../domain/entitys/payment.entity";

export const PAYMENT_TOKEN = new InjectionToken<IPayment<PaymentRequestDto, PaymentEntity>>('PAYMENT_TOKEN');