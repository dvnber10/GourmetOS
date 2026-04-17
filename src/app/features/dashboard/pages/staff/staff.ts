import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../../../core/aplication/services/theme.service';
import { Router } from '@angular/router';
import { GetUserUseCase } from '../../../../core/aplication/use-cases/users/GetUserUseCase';
import { firstValueFrom } from 'rxjs';
import { UserEntity } from '../../../../core/domain/entitys/user.entity';
import { GetAllTablesUseCase } from '../../../../core/aplication/use-cases/tables/GetAllTablesUseCase';
import { TableEntity } from '../../../../core/domain/entitys/table.entity'; 
import { GetProfileUseCase } from '../../../../core/aplication/use-cases/users/GetProfileUseCase';
import { LogoutUseCase } from '../../../../core/aplication/use-cases/auth/logoutUseCase';
import { NavbarComponent } from '../../components/navbar-component/navbar-component';
import { LoaderComponent } from '../../../auth/components/loader-component/loader-component';

@Component({
  selector: 'app-staff-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, NavbarComponent, LoaderComponent],
  templateUrl: './staff.html',
  styleUrls: ['./staff.scss']
})
export class Staff implements OnInit {
  // inyecccion de dependencias
  public themeService = inject(ThemeService);
  private router = inject(Router);
  private getUserUseCase = inject(GetUserUseCase);
  private getAllTablesUseCase = inject(GetAllTablesUseCase);
  private getProfileUseCase = inject(GetProfileUseCase);
  private logoutUseCase = inject(LogoutUseCase);
  

  //variables de uso del staff
  userName: string = '';
  restaurantName: string = 'Sede Principal'; // Esto vendría de la sesión
  user = signal<UserEntity | null>(null);
  tables = signal<TableEntity[]>([]);
  isLoading = signal<boolean>(false);
  tableId = signal<string>('');

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);

    try {
      //cargar el perfil del usuario para mostrar su nombre en el dashboard
      const userProfile = await firstValueFrom(this.getProfileUseCase.execute());
      //cargar el usuario para mostrar su nombre en el dashboard
      const userData = await firstValueFrom(this.getUserUseCase.execute(userProfile.id));
      this.user.set(userData);
      this.userName = userData.name;
      const tablesData = await firstValueFrom(this.getAllTablesUseCase.execute(1));
      this.tables.set(tablesData);
    } catch (error) {
      console.error('Error cargando sedes:', error);
    } finally {
      this.isLoading.set(false);
    }
  }
  goToTable(tableId: number) {
    // Navegamos a la ruta pasando el ID
    console.log("llendo a la mesa ", tableId)
    this.router.navigate(['/dashboard/see-table', tableId]);
  }
  logout() {
    this.logoutUseCase.execute().subscribe(success => {
      if (success) {
        this.router.navigate(['/login']);
      } else {
        console.error('Error during logout');
      }
    });
  }
}