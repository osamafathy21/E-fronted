export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  enrolledCourses: string[];
  completedCourses: string[];
  totalProgress: number;
  joinDate: Date;
}
