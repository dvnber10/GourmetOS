import { inject, Injectable } from "@angular/core";
import { USER_TOKEN } from "../../tokens/user.token";

@Injectable({
    providedIn: 'root'
})
export class GetProfileUseCase {
    private userService = inject(USER_TOKEN);
    execute() {
        return this.userService.getUserProfile();
    }
}