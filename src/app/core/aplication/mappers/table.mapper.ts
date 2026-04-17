import { Injectable } from "@angular/core";
import { TableRequestDto } from "../../infraestructure/dto/request/tables/tableRequestDto";
import { IMapper } from "../../domain/interfaces/IMapper";
import { TableEntity } from "../../domain/entitys/table.entity";

@Injectable({
    providedIn: 'root'
})
export class TableMapper implements IMapper<TableRequestDto, TableEntity> {
    fromDto(dto: TableRequestDto): TableEntity {
        return {
            id: dto.id,
            restaurantId: dto.restaurantId,
            tableNumber: dto.tableNumber,
            status: dto.status as 'FREE' | 'OCCUPIED' | 'RESERVED',
            createdAt: dto.createdAt
        };
    }
    toDto(entity: TableEntity): TableRequestDto {
        return {
            id: entity.id,
            restaurantId: entity.restaurantId,
            tableNumber: entity.tableNumber,
            status: entity.status,
            createdAt: entity.createdAt
        };
    }
    
}