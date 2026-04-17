import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { tokenInterceptor } from './core/infraestructure/http/interceptors/token.interceptor';

import { routes } from './app.routes';
import { SESSION_TOKEN } from './core/aplication/tokens/auth.token';
import { SessionHttpService } from './core/infraestructure/http/Api/session.service';
import { RestaurantHttpService } from './core/infraestructure/http/Api/restaurant.service';
import { RESTAURANT_TOKEN } from './core/aplication/tokens/restaurant.token';
import { USER_TOKEN } from './core/aplication/tokens/user.token';
import { UserHttpService } from './core/infraestructure/http/Api/user.service';
import { TableHttpService } from './core/infraestructure/http/Api/table.service';
import { TABLE_TOKEN } from './core/aplication/tokens/table.token';
import { CategoryHttpService } from './core/infraestructure/http/Api/category.service';
import { CATEGORY_TOKEN} from './core/aplication/tokens/category.token';
import { OrderHttpService } from './core/infraestructure/http/Api/order.service';
import { ORDER_TOKEN } from './core/aplication/tokens/order.token';
import { ProductHttpService } from './core/infraestructure/http/Api/product.service';
import { PRODUCT_TOKEN } from './core/aplication/tokens/product.token';
import { PaymentHttpService } from './core/infraestructure/http/Api/payment.service';
import { PAYMENT_TOKEN } from './core/aplication/tokens/payment.token';
import { COMANDA_TOKEN } from './core/aplication/tokens/comanda.token';
import { ComandasHttpService } from './core/infraestructure/http/Api/comandas.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([tokenInterceptor]) // Aquí registras tu interceptor funcional
    ),
    { provide: SESSION_TOKEN, useClass: SessionHttpService},
    { provide: RESTAURANT_TOKEN, useClass: RestaurantHttpService},
    { provide: USER_TOKEN, useClass: UserHttpService },
    { provide: TABLE_TOKEN, useClass: TableHttpService},
    { provide: CATEGORY_TOKEN, useClass: CategoryHttpService},
    { provide: ORDER_TOKEN, useClass: OrderHttpService},
    { provide: PRODUCT_TOKEN, useClass: ProductHttpService},
    { provide: PAYMENT_TOKEN, useClass: PaymentHttpService},
    { provide: COMANDA_TOKEN, useClass: ComandasHttpService}
  ]
};
