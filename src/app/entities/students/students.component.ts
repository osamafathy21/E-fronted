import { Component } from '@angular/core';

import { StudentListComponent } from './student-list/student-list.component';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentListComponent],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {}
