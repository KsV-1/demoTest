import { Component, OnInit } from '@angular/core';
import { StudentService, Student } from '../student.service';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
   imports: [CommonModule,AgGridAngular],  // <-- add this
})
export class StudentComponent implements OnInit {
  students: any[] = [];
  loading = false; 
  error = '';

  columnDefs = [
    { headerName: 'ID', field: 'id', sortable: true, filter: true },
    { headerName: 'Name', field: 'name', sortable: true, filter: true },
    { headerName: 'Age', field: 'age', sortable: true, filter: true },
    { headerName: 'Grade', field: 'grade', sortable: true, filter: true }
  ];
  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents(): void {
    this.loading = true;
    this.studentService.getStudents().subscribe({
      next: (data) => {
        console.log(data);
        this.students = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load students.';
        this.loading = false;
      },
    });
  }
}