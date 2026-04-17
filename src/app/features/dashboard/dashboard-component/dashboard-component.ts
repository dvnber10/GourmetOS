import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GetProfileUseCase } from '../../../core/aplication/use-cases/users/GetProfileUseCase';
import { GetUserUseCase } from '../../../core/aplication/use-cases/users/GetUserUseCase';
import { UserEntity } from '../../../core/domain/entitys/user.entity';


@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {
  private GetProfileUseCase = inject(GetProfileUseCase);
  private GetUserUseCase = inject(GetUserUseCase);
  private router = inject(Router);


  ngOnInit(): void {
    this.redirectUser();
  }

  private redirectUser(): void {


    this.GetProfileUseCase.execute().subscribe(profile => {
      this.GetUserUseCase.execute(profile.id).subscribe(user => {

        const RoleId = parseInt(user.roleId); // Asegúrate de que roleId sea un número
        // 2. Lógica de Redirección por Rol
        // Aquí es donde "limpiamos" el flujo principal
        console.log(RoleId); // Debug: Verificar el roleId obtenido
        switch (RoleId) {
          case 1:
            this.router.navigate(['/dashboard/admin']);
            break;
          case 2:
            this.router.navigate(['/dashboard/staff']);
            break;
          case 3:
            this.router.navigate(['/dashboard/customer']);
            break;
          case 4:
            this.router.navigate(['/dashboard/kitchen']);
            break;
          case 5:
            console.log('Intentando entrar a CAJERO...');
            this.router.navigate(['/dashboard/cashier']).then(nav => {
              console.log('¿La navegación fue exitosa?:', nav);
            });
            break;
          default:
            // Si el rol es extraño o no existe
            this.router.navigate(['/login']);
            break;
        }
        console.log('Redirección completada para el rol:', user.roleId); // Debug: Confirmar redirección
        if (RoleId < 1 || RoleId > 5) {
          this.router.navigate(['/login']);
          return;
        }
      });
    });
    // 1. Si no hay sesión, al login de inmediato

  }
}
