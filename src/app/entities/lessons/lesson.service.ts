import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Lesson } from './lesson.model';

@Injectable({ providedIn: 'root' })
export class LessonService {
  private lessonsSubject = new BehaviorSubject<Lesson[]>([]);
  lessons$ = this.lessonsSubject.asObservable();

  loadLessons(lessons: Lesson[]) {
    this.lessonsSubject.next(lessons);
  }
}
