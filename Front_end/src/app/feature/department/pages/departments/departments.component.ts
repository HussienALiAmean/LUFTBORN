import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';
import { FormField } from '../../models/formfield.model';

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
  departmentModel = {
    name: '',
    description: ''
  };
  departmentFields: FormField[] = [
    { key: 'name', label: 'Department Name', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' }
  ];
  columns = [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'studentsCount', label: 'Students' }
  ];

  constructor( private service: DepartmentService, private router: Router) 
  {
    this.load();
  }
  
  load() {
    this.service.getAllByPageing(this.page, this.size).subscribe(res => {
      this.departments = res.items;
      this.totalPages = res.totalPages;
    });
  }

  viewStudents(dep: Department) {
    this.router.navigate(['departments/students', dep.id]);
  }

  delete(dep: Department) {
    this.service.delete(dep.id).subscribe(() => this.load());
  }
  
  openAddDepartment() {
    this.departmentModel = {name: '', description: '' };
    this.showModal = true;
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
