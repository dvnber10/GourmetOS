import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

// Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

// Use Cases
import { GetProfileUseCase } from '../../../../core/aplication/use-cases/users/GetProfileUseCase';
import { LogoutUseCase } from '../../../../core/aplication/use-cases/auth/logoutUseCase';
import { GetUserUseCase } from '../../../../core/aplication/use-cases/users/GetUserUseCase';
import { ThemeService } from '../../../../core/aplication/services/theme.service';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule, MatToolbarModule, MatButtonModule, 
    MatIconModule, MatMenuModule, MatDividerModule,
  ],
  templateUrl: './navbar-component.html',
  styleUrls: ['./navbar-component.scss']
})
export class NavbarComponent implements OnInit {
  private router = inject(Router);
  private getProfileUseCase = inject(GetProfileUseCase);
  private getUserUseCase = inject(GetUserUseCase);
  private logoutUseCase = inject(LogoutUseCase);
  public themeService = inject(ThemeService);

  userName = signal<string>('Cargando...');
  userRole = signal<string>('Usuario');
  userInitial = signal<string>('U');

  private readonly roleNames: Record<string, string> = {
    '1': 'Administrador',
    '2': 'Staff / Mesero',
    '3': 'Cliente',
    '4': 'Cocina',
    '5': 'Cajero'
  };

  async ngOnInit(): Promise<void> {
    try {
      // Obtenemos el perfil directamente de la base de datos/API
      const userProfile = await firstValueFrom(this.getProfileUseCase.execute());
      const user = await firstValueFrom(this.getUserUseCase.execute(userProfile.id));
      this.userName.set(user.name);
      // Asumimos que el rol viene en el perfil, si no, puedes dejarlo fijo o mapearlo
      this.userRole.set(this.roleNames[user.roleId] || 'Personal'); 
      this.userInitial.set(user.name.charAt(0).toUpperCase());
    } catch (error) {
      console.error('Error al cargar perfil en Navbar:', error);
      this.userName.set('Invitado');
    }
  }

  logout(): void {
    this.logoutUseCase.execute().subscribe({
      next: (success) => {
        if (success) {
          localStorage.clear();
          this.router.navigate(['/login']);
        }
      },
      error: () => console.error('Error al cerrar sesión')
    });
  }
}