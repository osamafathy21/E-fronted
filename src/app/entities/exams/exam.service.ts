import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Exam } from './exam.model';

@Injectable({ providedIn: 'root' })
export class ExamService {
  private examsSubject = new BehaviorSubject<Exam[]>([]);
  exams$ = this.examsSubject.asObservable();

  loadExams(exams: Exam[]) {
    this.examsSubject.next(exams);
  }
}
