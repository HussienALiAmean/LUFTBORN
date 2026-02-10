import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { FormField } from '../../models/formfield.model';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-students',
  standalone: false,
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  departments: any[] = [];
  students: Student[] = [];
  departmentId!: string;
  page = 1;
  size = 10;
  showModal = false;

  studentModel = {
    fullName: '',
    departmentId: ''
  };

  studentFields : FormField[] = [
    { key: 'fullName', label: 'Full Name', type: 'text' },
    { key: 'departmentId',label: 'Department', type: 'select', options: [] }
  ];
  columns = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'department.name', label: 'Department' }
  ];

  constructor(private route: ActivatedRoute,private studentService: StudentService , private departmentService: DepartmentService)
  {
    this.departmentId = this.route.snapshot.paramMap.get('id')!;
    this.loadStudents();
    this.loadDepartmentsDDL();
  }

  loadStudents() {
    this.studentService.getByDepartment(this.departmentId, this.page, this.size)
      .subscribe(res => this.students = res.items);
  }
  loadDepartmentsDDL() {
  this.departmentService.getAll().subscribe(res => {
    this.departments = res.items;

    this.studentFields = [
      { key: 'fullName', label: 'Full Name', type: 'text' },
      { key: 'departmentId',label: 'Department', type: 'select', options: this.departments.map(d => ({ value: d.id
                                                                                                      ,label: d.name }))}
    ];
  });
}
  
  openAddStudent() {
  this.studentModel = { fullName: '', departmentId: this.departmentId };
  this.showModal = true;
}

  saveStudent(data: any) {
    this.studentService.create(data).subscribe(() => {
      this.showModal = false;
      this.loadStudents();
    });
  }
}
