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
  showUpdateModal = false;
  showViewModal = false;

  studentModel = {
    id: '',
    fullName: '',
    departmentId: ''
  };

  studentFields : FormField[] = [
    { key: 'fullName', label: 'Full Name', type: 'text' },
  ];
  columns = [
    { key: 'fullName', label: 'Full Name' }
  ];

  constructor(private route: ActivatedRoute,private studentService: StudentService , private departmentService: DepartmentService)
  {
    
  }
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.departmentId = params.get('id')!;
    });
    this.loadStudents();
  }

  loadStudents() {
    this.studentModel = { id: '', fullName: '', departmentId: this.departmentId };
    this.studentService.getByDepartment(this.departmentId, this.page, this.size)
      .subscribe(res => this.students = res.items);
  }
  
  
  openAddStudent() {
  this. studentModel = { id: '', fullName: '', departmentId: this.departmentId };
  this.showModal = true;
}
  
  viewStudent(student: Student) {
    this.studentModel = { id: student.id, fullName: student.fullName, departmentId: student.departmentId };
    this.showViewModal = true;
  }

  saveStudent(data: any) {
    data.departmentId = this.departmentId;
    this.studentService.create(data).subscribe(() => {
      this.showModal = false;
      this.studentModel = { id: '', fullName: '', departmentId: this.departmentId };
      this.loadStudents();
    });
  }
  editeStudent(student: Student) {
      this.studentModel = { id: student.id, fullName: student.fullName, departmentId: student.departmentId };
      this.showUpdateModal = true;
  }
  updateStudent(data: any) {
      data.departmentId = this.departmentId;
      this.studentService.update(data).subscribe(() => {
          this.studentModel = { id: '', fullName: '', departmentId: this.departmentId };
          this.showUpdateModal = false;
          this.loadStudents();
      });
  }
  deleteStudent(student: Student) {
      this.studentService.delete(student.id).subscribe(() => this.loadStudents());
  }
}
