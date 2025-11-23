import { Component, Input } from '@angular/core';
import { Course } from '../course.model';

@Component({
  selector: 'app-course-details',
  standalone: true,
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent {
  @Input() course!: Course;
}
