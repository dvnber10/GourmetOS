// application/mappers/payment.mapper.ts

import { Injectable } from '@angular/core';
import { PaymentOrderResponseDto } from '../../infraestructure/dto/request/Payments/PaymentsRequestDto';
import { PaymentEntity } from '../../domain/entitys/payment.entity';
import { IMapper } from '../../domain/interfaces/IMapper';


@Injectable({ providedIn: 'root' })
export class PaymentMapper implements IMapper<PaymentOrderResponseDto, PaymentEntity> {
    fromDto(dto: PaymentOrderResponseDto): PaymentEntity {
        return {
            id: dto.id,
            orderId: dto.orderId,
            finalTotal: dto.total,
            tax: dto.iva,
            netAmount: dto.subtotal,
            paymentDate: new Date(dto.createdAt),
            methodUsed: dto.method,
            isConfirmed: dto.status === 'PAID'
        };
    }
    toDto(entity: PaymentEntity): PaymentOrderResponseDto {
        return {
            id: entity.id,
            orderId: entity.orderId,
            amount: entity.finalTotal,
            method: entity.methodUsed,
            status: entity.isConfirmed ? 'PAID' : 'PENDING',
            createdAt: entity.paymentDate.toISOString(),
            subtotal: entity.netAmount,
            iva: entity.tax,
            total: entity.finalTotal
        };
    }


}