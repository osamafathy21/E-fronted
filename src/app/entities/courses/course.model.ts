export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  duration: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  categoryId: string;
  instructorId: string;
  enrollmentCount: number;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}
