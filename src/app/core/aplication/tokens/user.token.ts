import { InjectionToken } from "@angular/core";
import { UserEntity } from "../../domain/entitys/user.entity";
import { IUser } from "../../domain/interfaces/ICrud";
import { UserRequestDto } from "../../infraestructure/dto/request/user/userRequestDto";

export const USER_TOKEN = new InjectionToken<IUser<UserRequestDto, UserEntity>>('USER_TOKEN');