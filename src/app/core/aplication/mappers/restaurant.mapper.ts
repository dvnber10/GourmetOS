import { RestaurantEntity } from "../../domain/entitys/restaurant.entity";
import { RestaurantCreateDto } from "../../infraestructure/dto/request/restaurant/restaurantCreateDto";


export class RestaurantMapper {
  static fromDto(dto: RestaurantCreateDto): RestaurantEntity {
    return {
      ownerId: dto.ownerId,
      name: dto.name,
      address: dto.address,
      planId: dto.planId,
    };
  }

  static toDto(model: RestaurantEntity): RestaurantCreateDto {
    return {
      ownerId: model.ownerId,
      name: model.name,
      address: model.address,
      planId: model.planId,
    };
  }
}
