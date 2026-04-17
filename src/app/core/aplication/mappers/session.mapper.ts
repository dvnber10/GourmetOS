import { Injectable } from "@angular/core";
import { IMapper } from "../../domain/interfaces/IMapper";
import { SessionEntity } from "../../domain/entitys/session.entity";
import { SessionResponseDto } from "../../infraestructure/dto/response/auth/session.responseDto";
import { jwtDecode } from 'jwt-decode';

// src/app/core/aplication/mappers/auth-mapper.ts
@Injectable({ providedIn: 'root' })
export class SessionMapper implements IMapper<SessionResponseDto, SessionEntity> {

    fromDto(dto: SessionResponseDto): SessionEntity {
        // Aquí decodificas el token que me mostraste antes
        return dto as SessionEntity;
    }

    toDto(entity: SessionEntity): SessionResponseDto {
        throw new Error('No necesario para login');
    }
}