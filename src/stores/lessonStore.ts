import { create } from 'zustand';
import { LessonState, Lesson, FilterState } from '../types';
import { mockLessons } from '../utils/mockData';
import {
  filterLessonsByDateRange,
  filterLessonsByMonth,
  filterLessonsByType,
  isToday
} from '../utils/dateUtils';

const useLessonStore = create<
  LessonState & {
    fetchLessons: () => Promise<void>;
    setFilter: (filter: Partial<FilterState>) => void;
    resetFilter: () => void;
    takeLesson: (lessonId: string) => Promise<void>;
    updateLessonType: (lessonId: string, type: Lesson['type']) => void;
  }
>((set, get) => ({
  lessons: [],
  filteredLessons: [],
  isLoading: false,
  error: null,
  filter: {
    selectedMonth: null,
    startDate: null,
    endDate: null,
    lessonType: []
  },

  // Fetch lessons from API (mock implementation)
  fetchLessons: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use mock data for testing
      let lessons = mockLessons;
      
      // Dynamically calculate lesson types based on date
      const today = new Date();
      lessons = lessons.map(lesson => {
        // Only override type if it's not Available
        if (lesson.type !== 'Available') {
          const lessonDate = new Date(lesson.date);
          
          if (lessonDate < today) {
            return { ...lesson, type: 'Historic' };
          } else if (isToday(lesson.date)) {
            return { ...lesson, type: 'Today' };
          } else {
            return { ...lesson, type: 'Upcoming' };
          }
        }
        return lesson;
      });
      
      // Update lessons and apply current filters
      set({ lessons, isLoading: false });
      get().applyFilters(lessons);
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch lessons',
        isLoading: false 
      });
    }
  },

  // Apply filters to lessons
  applyFilters: (lessons: Lesson[]) => {
    const { filter } = get();
    
    let filtered = [...lessons];
    
    // Apply filters in sequence
    filtered = filterLessonsByMonth(filtered, filter.selectedMonth);
    filtered = filterLessonsByDateRange(filtered, filter.startDate, filter.endDate);
    filtered = filterLessonsByType(filtered, filter.lessonType);
    
    set({ filteredLessons: filtered });
  },

  // Update filter state
  setFilter: (newFilter: Partial<FilterState>) => {
    set(state => {
      const updatedFilter = { ...state.filter, ...newFilter };
      return { filter: updatedFilter };
    });
    
    // Re-apply filters
    const { lessons } = get();
    get().applyFilters(lessons);
  },

  // Reset filter to default state
  resetFilter: () => {
    set({ 
      filter: {
        selectedMonth: null,
        startDate: null,
        endDate: null,
        lessonType: []
      }
    });
    
    // Re-apply filters
    const { lessons } = get();
    get().applyFilters(lessons);
  },

  // Take an available lesson
  takeLesson: async (lessonId: string) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Update lesson in state
      set(state => {
        const updatedLessons = state.lessons.map(lesson => {
          if (lesson.id === lessonId) {
            return {
              ...lesson,
              type: 'Upcoming' as const,
              tutor: 'Sarah Tan' as const, // Current user
              status: 'Confirmed' as const
            };
          }
          return lesson;
        });
        
        // Re-apply filters to get updated filtered lessons
        let filtered = [...updatedLessons];
        const { filter } = state;
        filtered = filterLessonsByMonth(filtered, filter.selectedMonth);
        filtered = filterLessonsByDateRange(filtered, filter.startDate, filter.endDate);
        filtered = filterLessonsByType(filtered, filter.lessonType);
        
        return {
          lessons: updatedLessons,
          filteredLessons: filtered,
          isLoading: false
        };
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to take lesson',
        isLoading: false 
      });
    }
  },

  // Update lesson type (e.g., from Upcoming to Today)
  updateLessonType: (lessonId: string, type: Lesson['type']) => {
    set(state => {
      const updatedLessons = state.lessons.map(lesson => {
        if (lesson.id === lessonId) {
          return { ...lesson, type };
        }
        return lesson;
      });
      
      // Re-apply filters
      let filtered = [...updatedLessons];
      const { filter } = state;
      filtered = filterLessonsByMonth(filtered, filter.selectedMonth);
      filtered = filterLessonsByDateRange(filtered, filter.startDate, filter.endDate);
      filtered = filterLessonsByType(filtered, filter.lessonType);
      
      return {
        lessons: updatedLessons,
        filteredLessons: filtered
      };
    });
  }
}));

export default useLessonStore;