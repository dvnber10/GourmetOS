import { Injectable } from "@angular/core";
import { ComandaEntity } from "../../domain/entitys/comandas.entity";
import { IMapper } from "../../domain/interfaces/IMapper";
import { ComandaRequestDto } from "../../infraestructure/dto/request/comandas/comandasRequestDto";

@Injectable({
    providedIn: 'root'
})
export class ComandaMapper implements IMapper<ComandaRequestDto, ComandaEntity>{
    fromDto(dto: ComandaRequestDto): ComandaEntity {
        return dto as ComandaEntity;
    }
    toDto(entity: ComandaEntity): ComandaRequestDto {
        return entity as ComandaRequestDto;
    }

}