import { Component, Input } from '@angular/core';
import { Lesson } from '../lesson.model';

@Component({
  selector: 'app-lesson-player',
  standalone: true,
  templateUrl: './lesson-player.component.html',
  styleUrls: ['./lesson-player.component.css']
})
export class LessonPlayerComponent {
  @Input() lesson!: Lesson;
}
