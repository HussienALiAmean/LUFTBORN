import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericTableComponent } from './components/generic-table/generic-table.component';
import { StudentsComponent } from './pages/students/students.component';
import { DepartmentsComponent } from './pages/departments/departments.component';
import { DepartmentsRoutingModule } from './department-routing.module';
import { GenericModalComponent } from './components/generic-modal/generic-modal.component';
import { GenericUpdateModalComponent } from './components/generic-update-modal/generic-update-modal.component';
import { GenericViewModalComponent } from './components/generic-view-modal/generic-view-modal.component';



@NgModule({
  declarations: [StudentsComponent, DepartmentsComponent],
  imports: [
    CommonModule,
    GenericTableComponent,
    GenericModalComponent,
    GenericUpdateModalComponent,
    GenericViewModalComponent,
    DepartmentsRoutingModule
  ]

})
export class DepartmentModule { }
