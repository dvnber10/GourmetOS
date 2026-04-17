import { InjectionToken } from "@angular/core";
import { ISession } from "../../domain/interfaces/Isession";
import { AuthRegisterDto } from "../../infraestructure/dto/request/auth/AuthRegisterDto";
import { SessionEntity } from "../../domain/entitys/session.entity";
import { LoginRequestDto } from "../../infraestructure/dto/request/auth/login.requestDto";

export const SESSION_TOKEN = new InjectionToken<ISession<LoginRequestDto, AuthRegisterDto, SessionEntity>>('SESSION_TOKEN');