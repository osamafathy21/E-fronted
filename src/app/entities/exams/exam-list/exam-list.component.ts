import { Component, Input } from '@angular/core';
import { Exam } from '../exam.model';
import { ExamPlayerComponent } from '../exam-player/exam-player.component';

@Component({
  selector: 'app-exam-list',
  standalone: true,
  imports: [ExamPlayerComponent],
  templateUrl: './exam-list.component.html',
  styleUrls: ['./exam-list.component.css']
})
export class ExamListComponent {
  @Input() exams: Exam[] = [];
}
