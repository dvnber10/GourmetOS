import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../../../core/aplication/services/theme.service';
import { Router } from '@angular/router';

// Importaciones de Angular Material (Corregidas)
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field'; // Paquete correcto para el contenedor
import { MatInputModule } from '@angular/material/input';         // Paquete correcto para el input
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { LoginRequestDto } from '../../../../core/infraestructure/dto/request/auth/login.requestDto'; // DTO de entrada para login

// Importación del DTO según tu estructura de carpetas
import { LoginUseCase } from '../../../../core/aplication/use-cases/auth/loginUseCase';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],

})
export class Login implements OnInit, OnDestroy {

  constructor(
    private loginUseCase: LoginUseCase, // Inyectamos el caso de uso de login
    public themeService: ThemeService, // Public para que el HTML lo reconozca
    private router: Router,
    private ngZone: NgZone            // Private porque solo se usa aquí en el código
  ) { }
  // Modelo de datos para el login
  loginData: LoginRequestDto = {
    email: '',
    password: ''
  };
  isLoading = false;

  // Control del teclado táctil: indica en qué input se escribirá
  activeInput: 'email' | 'password' = 'email';

  // Estado del reloj
  isAnalog = true;
  currentTime = new Date();
  private timer: any;

  // Estilos de rotación para las manecillas (Reloj Analógico)
  hourHandStyle = '';
  minHandStyle = '';
  secHandStyle = '';

  ngOnInit(): void {
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        this.updateClock(); // Primera actualización
        this.timer = setInterval(() => {
          this.updateClock();
        }, 1000);
      }, 500); // Medio segundo de cortesía al navegador
    });
  }

  ngOnDestroy(): void {
    // Es vital limpiar el intervalo al destruir el componente para evitar fugas de memoria
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  /**
   * Cambia entre vista analógica y digital
   */
  toggleClock(): void {
    this.isAnalog = !this.isAnalog;
  }

  /**
   * Calcula el tiempo actual y las posiciones de las manecillas
   */
  updateClock(): void {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    // Lógica de grados: 
    // Horas: 360/12 = 30 grados por hora + ajuste por minutos
    // Minutos/Segundos: 360/60 = 60 grados por unidad
    this.ngZone.run(() => {
      this.currentTime = now;
      this.hourHandStyle = `rotate(${(h * 30) + (m / 2)}deg)`;
      this.minHandStyle = `rotate(${m * 6}deg)`;
      this.secHandStyle = `rotate(${s * 6}deg)`;
    });
  }

  /**
   * Maneja las pulsaciones del teclado en pantalla
   * @param key El valor de la tecla presionada o 'Del' para borrar
   */
  handleKeyPress(key: string): void {
    const currentVal = this.loginData[this.activeInput];

    if (key === 'Del') {
      // Elimina el último carácter
      this.loginData[this.activeInput] = currentVal.substring(0, currentVal.length - 1);
    } else {
      // Agrega el nuevo carácter (limitado a 20 por seguridad)
      if (currentVal.length < 20) {
        this.loginData[this.activeInput] = currentVal + key;
      }
    }
  }

  /**
   * Simulación del proceso de autenticación
   */
  onLogin(): void {
    if (!this.loginData.email || !this.loginData.password) {
      alert('Por favor, ingresa tus credenciales.');
      return;
    }

    console.log('Datos listos para enviar al servidor:', this.loginData);
    this.isLoading = true; // Activamos el spinner de carga
    this.loginUseCase.execute(this.loginData).subscribe({
      next: (session) => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error al iniciar sesión:', err);
        this.isLoading = false;
      }
    });
  }
  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}