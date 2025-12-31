import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterComponent from '../components/dashboard/FilterComponent';
import LessonCard from '../components/dashboard/LessonCard';
import useLessonStore from '../stores/lessonStore';
import { useAuthStore } from '../stores/authStore';
import { groupLessonsByMonth, formatMonthKey, sortLessonsByDate } from '../utils/dateUtils';

const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { filteredLessons, isLoading, error, fetchLessons } = useLessonStore();
  
  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Fetch lessons on mount
  useEffect(() => {
    fetchLessons();
  }, [fetchLessons]);

  // Group lessons by month
  const groupedLessons = groupLessonsByMonth(filteredLessons);
  const sortedMonthKeys = Object.keys(groupedLessons).sort().reverse();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">课程安排</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">在此管理您的课程安排和预订。</p>
      </div>

      {/* Filter Component */}
      <FilterComponent />

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">正在加载课程安排...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 mb-6">
          <p className="text-red-600 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* No Lessons Found */}
      {!isLoading && !error && sortedMonthKeys.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col items-center justify-center">
          <svg className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">没有找到课程</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">尝试调整筛选条件或稍后再试。</p>
        </div>
      )}

      {/* Lesson Groups by Month */}
      {!isLoading && !error && sortedMonthKeys.length > 0 && (
        <div className="space-y-8">
          {sortedMonthKeys.map(monthKey => (
            <div key={monthKey}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{formatMonthKey(monthKey)}</h2>
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {groupedLessons[monthKey].length} 节课程
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortLessonsByDate(groupedLessons[monthKey]).map(lesson => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SchedulePage;