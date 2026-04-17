import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { RestaurantGetAllUseCase } from '../../../../core/aplication/use-cases/restaurant/restaurantGetAllUseCase';
import { RestaurantEntity } from '../../../../core/domain/entitys/restaurant.entity';
import { ThemeService } from '../../../../core/aplication/services/theme.service';
import { GetUserUseCase } from '../../../../core/aplication/use-cases/users/GetUserUseCase';
import { UserEntity } from '../../../../core/domain/entitys/user.entity';
import { GetProfileUseCase } from '../../../../core/aplication/use-cases/users/GetProfileUseCase';
import { LogoutUseCase } from '../../../../core/aplication/use-cases/auth/logoutUseCase';
import { NavbarComponent } from '../../components/navbar-component/navbar-component';
import { LoaderComponent } from '../../../auth/components/loader-component/loader-component';

import { Chart, ChartConfiguration, ChartData, registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

// REGISTRO OBLIGATORIO PARA CHART.JS 4+
Chart.register(...registerables);

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    NavbarComponent, 
    LoaderComponent, 
    BaseChartDirective
  ],
  templateUrl: './admin.html',
  styleUrls: ['./admin.scss']
})
export class Admin implements OnInit {
  public themeService = inject(ThemeService);
  private restaurantGetAllUseCase = inject(RestaurantGetAllUseCase);
  private router = inject(Router);
  private getUserUseCase = inject(GetUserUseCase);
  private getProfileUseCase = inject(GetProfileUseCase);
  private logoutUseCase = inject(LogoutUseCase);

  restaurants = signal<RestaurantEntity[]>([]);
  user = signal<UserEntity | null>(null);
  isLoading = signal<boolean>(false);
  userName: string = '';
  today = new Date(); 

  // Señal para KPIs Globales
  globalStats = signal({
    totalMonthly: 0,
    totalQuarterly: 0,
    totalAnnual: 0,
    activeRestaurants: 0
  });

  // Configuración de Gráfico de Líneas (Crecimiento)
  public lineChartData: ChartData<'line'> = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    datasets: [{
      data: [65, 59, 80, 81, 56, 95],
      label: 'Ventas Globales',
      fill: true,
      tension: 0.4,
      borderColor: '#3f51b5',
      backgroundColor: 'rgba(63, 81, 181, 0.1)'
    }]
  };

  // Configuración de Gráfico de Torta (Sedes)
  public pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#4bc0c0']
    }]
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  };

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);
    try {
      // 1. Cargar Perfil y Usuario
      const userProfile = await firstValueFrom(this.getProfileUseCase.execute());
      const userData = await firstValueFrom(this.getUserUseCase.execute(userProfile.id));
      this.user.set(userData);
      this.userName = userData.name;

      // 2. Cargar Sedes (Una sola vez)
      const restaurantsData = await firstValueFrom(this.restaurantGetAllUseCase.execute(1));
      this.restaurants.set(restaurantsData);

      if (restaurantsData.length === 0) {
        this.router.navigate(['/setup-restaurant']);
        return;
      }

      // 3. Procesar Datos para Dashboard
      this.processDashboardStats(restaurantsData);

    } catch (error) {
      console.error('Error cargando Dashboard:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  processDashboardStats(res: RestaurantEntity[]) {
    // Actualizar Gráfico de Torta (Nombres de sedes reales)
    this.pieChartData = {
      labels: res.map(r => r.name),
      datasets: [{
        data: res.map(() => Math.floor(Math.random() * 1000000)),
        backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#4bc0c0']
      }]
    };

    // Actualizar KPIs Numéricos
    this.globalStats.set({
      totalMonthly: 15400000,
      totalQuarterly: 42800000,
      totalAnnual: 120500000,
      activeRestaurants: res.length
    });
  }

  addRestaurant() { this.router.navigate(['/setup-restaurant']); }
  
  manageUsers(resId: number) { this.router.navigate([`/dashboard/admin/restaurant/${resId}/users`]); }
  
  manageProducts(resId: number) { this.router.navigate([`/dashboard/admin/restaurant/${resId}/products`]); }

  logout() {
    this.logoutUseCase.execute().subscribe(() => this.router.navigate(['/login']));
  }
}