import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { ErrorLayoutComponent } from './layouts/error-layout/error-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { DepartmentsComponent } from './feature/department/pages/departments/departments.component';
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';

export const routes: Routes = [

    { path: '',
      redirectTo: 'departments',
      pathMatch: 'full'
    },
    { path: 'departments',
      canActivate: [authGuard],
      component: HomeLayoutComponent,
      loadChildren: () =>import('./feature/department/department.module').then(m => m.DepartmentModule)
    },
    { path: 'auth',
      component: AuthLayoutComponent,
      canActivate: [guestGuard],
      loadChildren: () => import('./feature/auth/auth.module').then(m => m.AuthModule)
    },
    { path: '**',
      component: ErrorLayoutComponent,
  },
];
