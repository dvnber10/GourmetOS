import { Injectable } from "@angular/core";
import { ProductRequestDto } from "../../infraestructure/dto/request/Product/ProductRequestDto";
import { ProductEntity } from "../../domain/entitys/product.entity";

@Injectable({ providedIn: 'root' })

export class ProductMapper {
    static fromDto(dto: ProductRequestDto): ProductEntity {
        return {
            id: dto.id,
            name: dto.name,
            restaurantId: dto.restaurantId,
            categoryId: dto.categoryId,
            price: dto.price,
            isAvailable: dto.isAvailable,

        };
    }

    static toDto(model: ProductEntity): ProductRequestDto {
        return {
            id: model.id,
            name: model.name,
            restaurantId: model.restaurantId,
            categoryId: model.categoryId,
            price: model.price,
            isAvailable: model.isAvailable,
        };
    }
}