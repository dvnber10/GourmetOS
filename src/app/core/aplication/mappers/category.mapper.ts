import { Injectable } from "@angular/core";
import { IMapper } from "../../domain/interfaces/IMapper";
import { CategoryEntity } from "../../domain/entitys/category.entity";
import { CategoryRequestDto } from "../../infraestructure/dto/request/Category/CategoryRequestDto";

@Injectable({
    providedIn: 'root'
})
export class CategoryMapper implements IMapper<CategoryRequestDto, CategoryEntity> {
    fromDto(dto: CategoryRequestDto): CategoryEntity {
        return {
            id: dto.id,
            name: dto.name,
            restaurantId: dto.restaurantId
        };
    }
    toDto(entity: CategoryEntity): CategoryRequestDto {
        return {
            id: entity.id,
            name: entity.name,
            restaurantId: entity.restaurantId
        };
    }
    
    
}
