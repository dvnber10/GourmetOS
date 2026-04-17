import { Injectable } from "@angular/core";
import { UserEntity } from "../../domain/entitys/user.entity";
import { UserRequestDto } from "../../infraestructure/dto/request/user/userRequestDto";
import { IMapper } from "../../domain/interfaces/IMapper";

@Injectable({ providedIn: 'root' })
export class UserMapper implements IMapper<UserRequestDto, UserEntity> {
    fromDto(dto: UserRequestDto): UserEntity {
        return {
            id: dto.id,
            name: dto.name,
            email: dto.email,
            roleId: dto.roleId,
            restaurantId: dto.restaurantId,
            planId: dto.planId
        };
    }
    toDto(entity: UserEntity): UserRequestDto {
        return {
            id: entity.id,
            name: entity.name,
            email: entity.email,
            roleId: entity.roleId,
            restaurantId: entity.restaurantId,
            planId: entity.planId
        };
    }
}