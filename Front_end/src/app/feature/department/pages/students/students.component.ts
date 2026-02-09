import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { GenericTableComponent } from '../../components/generic-table/generic-table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: false,
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
students: Student[] = [];
  departmentId!: string;
  page = 1;
  size = 10;

  columns = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'department.name', label: 'Department' }
  ];

  constructor(private route: ActivatedRoute,private service: StudentService )
  {
    this.departmentId = this.route.snapshot.paramMap.get('id')!;
    this.load();
  }

  load() {
    this.service.getByDepartment(this.departmentId, this.page, this.size)
      .subscribe(res => this.students = res.items);
  }
}
