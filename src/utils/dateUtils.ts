import { Lesson, GroupedLessons } from '../types';

// Format date to display format (e.g., "November 8, 2025")
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format time to display format (e.g., "10:00 AM")
export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

// Get month name from date string (e.g., "November 2025")
export const getMonthName = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  });
};

// Get month key for grouping (e.g., "2025-11")
export const getMonthKey = (dateString: string): string => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

// Group lessons by month
export const groupLessonsByMonth = (lessons: Lesson[]): GroupedLessons => {
  return lessons.reduce((groups: GroupedLessons, lesson) => {
    const monthKey = getMonthKey(lesson.date);
    if (!groups[monthKey]) {
      groups[monthKey] = [];
    }
    groups[monthKey].push(lesson);
    return groups;
  }, {});
};

// Check if lesson is today
export const isToday = (dateString: string): boolean => {
  const today = new Date();
  const lessonDate = new Date(dateString);
  return (
    lessonDate.getDate() === today.getDate() &&
    lessonDate.getMonth() === today.getMonth() &&
    lessonDate.getFullYear() === today.getFullYear()
  );
};

// Filter lessons by date range
export const filterLessonsByDateRange = (
  lessons: Lesson[],
  startDate: Date | null,
  endDate: Date | null
): Lesson[] => {
  if (!startDate && !endDate) {
    return lessons;
  }

  return lessons.filter(lesson => {
    const lessonDate = new Date(lesson.date);
    let isAfterStart = true;
    let isBeforeEnd = true;

    if (startDate) {
      isAfterStart = lessonDate >= startDate;
    }

    if (endDate) {
      // Set end date to end of day
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999);
      isBeforeEnd = lessonDate <= endOfDay;
    }

    return isAfterStart && isBeforeEnd;
  });
};

// Filter lessons by month
export const filterLessonsByMonth = (
  lessons: Lesson[],
  monthKey: string | null
): Lesson[] => {
  if (!monthKey) {
    return lessons;
  }

  return lessons.filter(lesson => {
    const lessonMonthKey = getMonthKey(lesson.date);
    return lessonMonthKey === monthKey;
  });
};

// Filter lessons by type
export const filterLessonsByType = (
  lessons: Lesson[],
  lessonTypes: string[]
): Lesson[] => {
  if (lessonTypes.length === 0) {
    return lessons;
  }

  return lessons.filter(lesson => lessonTypes.includes(lesson.type));
};

// Get all unique month keys from lessons
export const getUniqueMonths = (lessons: Lesson[]): string[] => {
  const monthKeys = lessons.map(lesson => getMonthKey(lesson.date));
  return Array.from(new Set(monthKeys)).sort();
};

// Format month key to display name (e.g., "2025-11" to "November 2025")
export const formatMonthKey = (monthKey: string): string => {
  const [year, month] = monthKey.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  });
};

// Get current month key (e.g., "2025-11")
export const getCurrentMonthKey = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

// Get today's date in ISO format
export const getTodayIsoString = (): string => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString();
};

// Sort lessons by date (ascending)
export const sortLessonsByDate = (lessons: Lesson[]): Lesson[] => {
  return [...lessons].sort((a, b) => {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
};

// Get lessons grouped by type
export const groupLessonsByType = (lessons: Lesson[]): {
  today: Lesson[];
  upcoming: Lesson[];
  available: Lesson[];
  historic: Lesson[];
} => {
  const todayLessons = lessons.filter(lesson => lesson.type === 'Today');
  const upcomingLessons = lessons.filter(lesson => lesson.type === 'Upcoming');
  const availableLessons = lessons.filter(lesson => lesson.type === 'Available');
  const historicLessons = lessons.filter(lesson => lesson.type === 'Historic');

  return {
    today: sortLessonsByDate(todayLessons),
    upcoming: sortLessonsByDate(upcomingLessons),
    available: sortLessonsByDate(availableLessons),
    historic: sortLessonsByDate(historicLessons)
  };
};