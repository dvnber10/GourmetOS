import { inject, Injectable } from "@angular/core";
import { SessionHttpService } from "../../../infraestructure/http/Api/session.service";

@Injectable({
    providedIn: 'root'
})
export class LogoutUseCase {
    private AuthService = inject(SessionHttpService);
    execute() {
        return this.AuthService.Logout();
    }
}