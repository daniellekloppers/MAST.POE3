// App/types/MenuItem.ts

export type CourseType = 'starter' | 'main' | 'dessert' | 'drink';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  course: CourseType;
}
