import { inject, Injectable } from "@angular/core";
import { USER_TOKEN } from "../../tokens/user.token";
import { Observable } from "rxjs";
import { UserEntity } from "../../../domain/entitys/user.entity";

@Injectable({ providedIn: 'root' })

export class GetUserUseCase {
  private userService =  inject(USER_TOKEN);
  execute(id: string): Observable<UserEntity> {
    return this.userService.Get(id);
  }
}