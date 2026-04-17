import { Routes } from '@angular/router';

import { Login } from "./features/auth/pages/login/login"
import { AuthComponent } from "./features/auth/pages/auth-component/auth-component"
import { Register } from "./features/auth/pages/register/register"
import { SetupRestaurant } from './features/dashboard/pages/setup-restaurent/setup-restaurant';
import { DashboardComponent } from './features/dashboard/dashboard-component/dashboard-component';
import { Admin } from './features/dashboard/pages/admin/admin';
import { Staff } from './features/dashboard/pages/staff/staff';
import { Custommer } from './features/dashboard/pages/custommer/custommer';
import { SeeTable } from './features/tables/pages/see-table/see-table';
import { AuthGuard } from './core/aplication/services/guard.service';
import { Kitchen } from './features/dashboard/pages/kitchen/kitchen';
import { Cashier } from './features/dashboard/pages/cashier/cashier';

export const routes: Routes = [
	{ path: '', redirectTo: '/login', pathMatch: 'full' },
	{
	    path: '',
	    component: AuthComponent,
	    children: [
	      { path: 'login', component: Login },
	      { path: 'register', component: Register }
	    ],
	},

	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'dashboard/admin', component: Admin, canActivate: [AuthGuard] },
	{ path: 'dashboard/staff', component: Staff, canActivate: [AuthGuard] },
	{ path: 'dashboard/customer', component: Custommer, canActivate: [AuthGuard] },
	{ path: 'setup-restaurant', component: SetupRestaurant, canActivate: [AuthGuard] },
	{ path: 'dashboard/see-table/:tableId', component: SeeTable, canActivate: [AuthGuard] },
	{ path: 'dashboard/kitchen', component: Kitchen, canActivate: [AuthGuard] },
	{ path: 'dashboard/cashier', component: Cashier, canActivate: [AuthGuard] },
	{ path: '**', redirectTo: '/login' }
];
