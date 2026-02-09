import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { StudentsComponent } from "./pages/students/students.component";
import { DepartmentsComponent } from "./pages/departments/departments.component";

export const routes: Routes = [
  { path: 'departments', component: DepartmentsComponent },
  { path: 'students/:id', component: StudentsComponent },
  { path: '', redirectTo: 'departments', pathMatch: 'full' },  
  { path: '**', loadComponent: () => import('../../shared/components/error/error.component').then(c => c.ErrorComponent) }  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DepartmentsRoutingModule {}