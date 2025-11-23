import { Component, Input } from '@angular/core';
import { Student } from '../student.model';

@Component({
  selector: 'app-student-details',
  standalone: true,
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent {
  @Input() student!: Student;
}
