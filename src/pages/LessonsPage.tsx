import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterComponent from '../components/dashboard/FilterComponent';
import LessonCard from '../components/dashboard/LessonCard';
import { useAuthStore } from '../stores/authStore';
import useLessonStore from '../stores/lessonStore';
import { groupLessonsByMonth, formatMonthKey, sortLessonsByDate } from '../utils/dateUtils';

const LessonsPage: React.FC = () => {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const { fetchLessons, filteredLessons, isLoading, error } = useLessonStore();
  const navigate = useNavigate();

  // Check authentication status
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, isAuthLoading, navigate]);

  // Fetch lessons on component mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchLessons();
    }
  }, [isAuthenticated, fetchLessons]);

  // Group lessons by month
  const groupedLessons = groupLessonsByMonth(filteredLessons);
  
  // Get sorted month keys
  const sortedMonthKeys = Object.keys(groupedLessons).sort().reverse();

  // Loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="flex flex-col items-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">正在加载课程...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
          <div className="flex items-center">
            <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">错误</span>
          </div>
          <p className="mt-2 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">课程</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">在此浏览和管理所有课程。</p>
      </div>

      {/* Filter Component */}
      <FilterComponent />

      {/* Lessons Content */}
      <div className="space-y-8">
        {sortedMonthKeys.length > 0 ? (
          sortedMonthKeys.map(monthKey => (
            <div key={monthKey}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {formatMonthKey(monthKey)}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortLessonsByDate(groupedLessons[monthKey]).map(lesson => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <svg className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">没有课程</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">当前没有符合条件的课程。</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonsPage;