import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  // 1. Rutas que no necesitan enviar credenciales (Login / Registro)
  const excludedRoutes = ['/auth/login', '/auth/register'];
  const isExcluded = excludedRoutes.some(url => req.url.includes(url));

  let authReq = req;

  // 2. Si la ruta no está excluida, clona la solicitud con withCredentials: true
  if (!isExcluded) {
    authReq = req.clone({
      withCredentials: true // ✅ Envía la cookie automáticamente
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // 3. Si el servidor responde 401 (No autorizado/Expirado)
      if (error.status === 401) {
        console.warn('⚠️ Sesión expirada o no autorizada. Redirigiendo...');
        // No necesitas borrar el token de localStorage porque ya no está allí
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};   