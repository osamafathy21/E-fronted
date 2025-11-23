import { Component, Input } from '@angular/core';
import { Exam } from '../exam.model';

@Component({
  selector: 'app-exam-player',
  standalone: true,
  templateUrl: './exam-player.component.html',
  styleUrls: ['./exam-player.component.css']
})
export class ExamPlayerComponent {
  @Input() exam!: Exam;
}
