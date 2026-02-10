import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';
import { FormField } from '../../models/formfield.model';
import { ViewField } from '../../models/ViewField.model';

@Component({
  selector: 'app-departments',
  standalone: false,
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent {

  departments: Department[] = [];
  page = 1;
  size = 5;
  totalPages = 0;
  showModal = false;
  showUpdateModal = false;
  
  departmentModel = {
    id: '',
    name: '',
    description: ''
  };
  departmentFields: FormField[] = [
    { key: 'name', label: 'Department Name', type: 'text', required: true },
    { key: 'description', label: 'Description', type: 'text' ,required: true},
  ];
  departmentViewFields: ViewField[] = [
    { key: 'name', label: 'Department Name' },
    { key: 'description', label: 'Department Description' }
  ];
  columns = [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' }
  ];

  constructor( private service: DepartmentService, private router: Router) 
  {
    this.load();
  }
  
  load() {
    this.departmentModel = { id: '', name: '', description: '' };

    this.service.getAllByPageing(this.page, this.size).subscribe(res => {
      this.departments = res.items;
      this.totalPages = res.totalPages;
    });
  }
  openAddDepartment() {
    this.departmentModel = {id: '', name: '', description: '' };
    this.showModal = true;
  }
  viewStudents(dep: Department) {
    this.router.navigate(['departments/students', dep.id]);
  }
  editdepartment(dep: Department) {
    this.departmentModel = { id: dep.id, name: dep.name, description: dep.description };
    this.showUpdateModal = true;
  }

  deleteDepartment(dep: Department) {
    this.service.delete(dep.id).subscribe(() => this.load());
  }
  updateDepartment(data: any) {

    this.service.update(data.id, data).subscribe(() => {
      this.showUpdateModal = false;
      this.load();
    });
  }



  saveDepartment(data: any) {
    this.service.create(data).subscribe(() => {
      this.showModal = false;
      this.load();
    });
  }
  Next() {
    this.page += 1;
    this.load();
  }

  Prev() {
    this.page -= 1;
    this.load();
  }


}
