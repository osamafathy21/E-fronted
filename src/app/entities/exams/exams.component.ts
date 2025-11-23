import { Component } from '@angular/core';

import { ExamListComponent } from './exam-list/exam-list.component';

@Component({
  selector: 'app-exams',
  standalone: true,
  imports: [ExamListComponent],
  templateUrl: './exams.component.html',
  styleUrls: ['./exams.component.css']
})
export class ExamsComponent {}
