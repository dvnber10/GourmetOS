import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterModule } from '@angular/router';
import { RegisterUseCase } from '../../../../core/aplication/use-cases/auth/registerUseCase';
import { confirmPasswordValidator } from '../../../../core/infraestructure/http/interceptors/password.validator';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {
  isLoading = false;
  private fb = inject(FormBuilder);
  private registerUseCase = inject(RegisterUseCase);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required, confirmPasswordValidator('password')]]
  });

  onRegister() {
    if (this.registerForm.valid && !this.isLoading) {
      this.isLoading = true; // Bloqueamos antes de la petición
      this.registerForm.disable(); // Deshabilitamos todo el form para que no editen nada

      this.registerUseCase.execute(this.registerForm.value).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          
          this.snackBar.open('✅ ' + response.message, 'Entendido', {
            duration: 4000,
            horizontalPosition: 'center', // <-- Al centro
            verticalPosition: 'top',      // <-- Arriba
            panelClass: ['success-snackbar']
          });

          // Esperamos un segundo para que vea el mensaje antes de moverlo
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },
        error: (err) => {
          this.isLoading = false;
          this.registerForm.enable(); // Re-habilitamos si hay error para que corrija
          
          const errorMessage = err.error?.message || 'Error al registrar';
          this.snackBar.open('❌ ' + errorMessage, 'Cerrar', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
}