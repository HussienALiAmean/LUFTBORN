import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericTableComponent } from './components/generic-table/generic-table.component';
import { StudentsComponent } from './pages/students/students.component';
import { DepartmentsComponent } from './pages/departments/departments.component';
import { DepartmentsRoutingModule } from './department-routing.module';
import { GenericModalComponent } from './components/generic-modal/generic-modal.component';



@NgModule({
  declarations: [StudentsComponent, DepartmentsComponent],
  imports: [
    CommonModule,
    GenericTableComponent,
    GenericModalComponent,
    DepartmentsRoutingModule
  ]

})
export class DepartmentModule { }
