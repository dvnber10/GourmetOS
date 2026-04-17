import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RestaurantCreateUseCase } from '../../../../core/aplication/use-cases/restaurant/restaurantCreateUseCase';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GetProfileUseCase } from '../../../../core/aplication/use-cases/users/GetProfileUseCase';
import { UserEntity } from '../../../../core/domain/entitys/user.entity';

@Component({
  selector: 'app-setup-restaurant',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // <--- Para el [formGroup]
    MatCardModule,
    MatFormFieldModule,  // <--- El que te da el error
    MatInputModule,      // <--- Para que el input funcione dentro del field
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './setup-restaurant.html',
  styleUrls: ['./setup-restaurant.scss']
})
export class SetupRestaurant {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private createRestaurantUseCase = inject(RestaurantCreateUseCase);
  private getProfileUseCase = inject(GetProfileUseCase);

  isLoading = signal(false);
  restaurantForm: FormGroup;
  userProfile = signal<UserEntity | null>(null);

  constructor() {
    this.restaurantForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required]]
    });
    //obtener el perfil de usuario
    this.loadUserProfile();
  }

  async onSubmit() {
    if (this.restaurantForm.invalid) return;

    this.isLoading.set(true);
    try {
      const payload = {
        ownerId: Number(this.userProfile()?.id || 0),
        name: this.restaurantForm.value.name,
        address: this.restaurantForm.value.address,
        planId: this.userProfile()?.planId ?? 1  // Si es undefined, usa el plan 1
      };

      await firstValueFrom(this.createRestaurantUseCase.execute(payload));

      this.snackBar.open('¡Sede creada correctamente!', 'OK', { duration: 3000 });
      this.router.navigate(['/dashboard/admin']);

    } catch (error) {
      this.snackBar.open('Error al crear el restaurante', 'Cerrar', { duration: 3000 });
    } finally {
      this.isLoading.set(false);
    }
  }
  // funcion para ir atras
  goBack() {
    this.router.navigate(['/dashboard/admin']);
  }
  private async loadUserProfile() {
    try {
      const profile = await firstValueFrom(this.getProfileUseCase.execute());
      this.userProfile.set(profile);
    } catch (error) {
      console.error('Error al cargar el perfil del usuario', error);
    }
  }
}