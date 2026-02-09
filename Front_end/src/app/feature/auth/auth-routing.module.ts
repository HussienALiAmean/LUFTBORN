import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./pages/login/login.component";
import { NgModule } from "@angular/core";
import { RegistrationComponent } from "./pages/registration/registration.component";

const routes: Routes = [
  { path: 'login', component: LoginComponent },  
  { path: 'Registration', component: RegistrationComponent }  ,
  { path: '', redirectTo: 'login', pathMatch: 'full' },  
  { path: '**', loadComponent: () => import('../../shared/components/error/error.component').then(c => c.ErrorComponent) }  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule {}