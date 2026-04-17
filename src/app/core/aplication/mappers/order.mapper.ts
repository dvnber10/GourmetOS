import { Injectable } from "@angular/core";
import { OrderEntity, OrderItemEntity } from "../../domain/entitys/order.entity";
import { IMapper } from "../../domain/interfaces/IMapper";
import { OrderRequestDto, OrderItemRequest } from "../../infraestructure/dto/request/Order/OrderRequestDto";

@Injectable({ providedIn: 'root' })
export class OrderMapper implements IMapper<OrderRequestDto, OrderEntity> {

    fromDto(dto: OrderRequestDto): OrderEntity {
        // Mapeo básico para inicializar la entidad si es necesario
        return {
            id: 0,
            tableId: dto.tableId,
            tableNumber: dto.tableNumber,
            status: 0,
            total: 0,
            items: dto.items.map(i => ({ ...i, id: 0, productName: '', price: 0 })),
            createdAt: new Date().toISOString(),
            confirmedAt: null, readyAt: null, completedAt: null, estimatedPreparationMinutes: null
        } as OrderEntity;
    }

    toDto(entity: OrderEntity): OrderRequestDto {
        return {
            tableId: entity.tableId,
            tableNumber: entity.tableNumber,
            items: entity.items.map(i => ({
                productId: i.productId,
                quantity: i.quantity
            }))
        };
    }
}