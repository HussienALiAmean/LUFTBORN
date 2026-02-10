import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { HomeComponent } from "./pages/home/home.component";

export const routes: Routes = [
  { path: '', redirectTo: 'landingpage', pathMatch: 'full' },  
  { path: 'landingpage', component: HomeComponent },
  { path: '**', loadComponent: () => import('../../shared/components/error/error.component').then(c => c.ErrorComponent) }  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule {}