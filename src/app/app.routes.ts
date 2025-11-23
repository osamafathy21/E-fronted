
import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
	},
	{
		path: 'dashboard',
		loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
	},
	{
		path: 'courses',
		loadComponent: () => import('./entities/courses/courses.component').then(m => m.CoursesComponent)
	},
	{
		path: 'students',
		loadComponent: () => import('./entities/students/students.component').then(m => m.StudentsComponent)
	},
	{
		path: 'exams',
		loadComponent: () => import('./entities/exams/exams.component').then(m => m.ExamsComponent)
	},
	{
		path: 'lessons',
		loadComponent: () => import('./entities/lessons/lessons.component').then(m => m.LessonsComponent)
	},
	{
		path: 'instructors',
		loadComponent: () => import('./entities/instructors/instructors.component').then(m => m.InstructorsComponent)
	}
];
