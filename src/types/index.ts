// Lesson type definitions
export interface Lesson {
  id: string;
  date: string; // ISO string format
  type: 'Historic' | 'Upcoming' | 'Available' | 'Today';
  subject: string;
  students: string[];
  tutor: string | null;
  status: 'Completed' | 'Confirmed' | 'Available';
}

// Filter type definitions
export interface FilterState {
  selectedMonth: string | null;
  startDate: Date | null;
  endDate: Date | null;
  lessonType: string[];
}

// Auth type definitions
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'tutor';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// UI type definitions
export interface UIState {
  theme: 'light' | 'dark';
  isSidebarOpen: boolean;
}

// Lesson store type definitions
export interface LessonState {
  lessons: Lesson[];
  filteredLessons: Lesson[];
  isLoading: boolean;
  error: string | null;
  filter: FilterState;
  applyFilters: (lessons: Lesson[]) => void;
}

// API response type definitions
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// Grouped lessons type
export interface GroupedLessons {
  [key: string]: Lesson[];
}