import { Component } from '@angular/core';

import { CourseListComponent } from './course-list/course-list.component';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CourseListComponent],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {}
