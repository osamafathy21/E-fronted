import { Component } from '@angular/core';

import { LessonPlayerComponent } from './lesson-player/lesson-player.component';

@Component({
  selector: 'app-lessons',
  standalone: true,
  imports: [LessonPlayerComponent],
  templateUrl: './lessons.component.html',
  styleUrls: ['./lessons.component.css']
})
export class LessonsComponent {}
