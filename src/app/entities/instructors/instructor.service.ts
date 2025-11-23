import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Instructor } from './instructor.model';

@Injectable({ providedIn: 'root' })
export class InstructorService {
  private instructorsSubject = new BehaviorSubject<Instructor[]>([]);
  instructors$ = this.instructorsSubject.asObservable();

  loadInstructors(instructors: Instructor[]) {
    this.instructorsSubject.next(instructors);
  }
}
