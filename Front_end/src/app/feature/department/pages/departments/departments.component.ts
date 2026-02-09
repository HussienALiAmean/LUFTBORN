import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';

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
    this.service.getAll(this.page, this.size).subscribe(res => {
      this.departments = res.items;
      this.totalPages = res.totalPages;
    });
  }

  viewStudents(dep: Department) {
    this.router.navigate(['/students', dep.id]);
  }

  delete(dep: Department) {
    this.service.delete(dep.id).subscribe(() => this.load());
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
