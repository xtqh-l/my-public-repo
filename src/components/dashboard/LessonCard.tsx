import React from 'react';
import { Lesson } from '../../types';
import { formatDate, formatTime } from '../../utils/dateUtils';
import useLessonStore from '../../stores/lessonStore';

interface LessonCardProps {
  lesson: Lesson;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson }) => {
  const { takeLesson, isLoading } = useLessonStore();

  const handleTakeLesson = () => {
    if (lesson.type === 'Available') {
      takeLesson(lesson.id);
    }
  };

  // Get color based on lesson type
  const getLessonColor = () => {
    switch (lesson.type) {
      case 'Today':
        return 'today';
      case 'Upcoming':
        return 'upcoming';
      case 'Available':
        return 'available';
      case 'Historic':
        return 'historic';
      default:
        return 'medium';
    }
  };

  const lessonColor = getLessonColor();

  return (
    <div className="lesson-card bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4" style={{ borderLeftColor: `var(--tw-color-${lessonColor})` }}>
      {/* Lesson Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium capitalize`} style={{ backgroundColor: `var(--tw-color-${lessonColor})/10`, color: `var(--tw-color-${lessonColor})` }}>
            {lesson.type === 'Today' ? '今日' : lesson.type === 'Upcoming' ? '即将到来' : lesson.type === 'Available' ? '可预约' : '历史'}
          </span>
          <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">{lesson.subject}</h3>
        </div>
        {lesson.type === 'Available' && (
          <button
            onClick={handleTakeLesson}
            disabled={isLoading}
            className="px-4 py-2 bg-available hover:bg-available/90 text-white rounded-md text-sm font-medium transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? '加入中...' : '加入课程'}
          </button>
        )}
      </div>

      {/* Lesson Details */}
      <div className="space-y-3">
        {/* Date and Time */}
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <svg className="h-5 w-5 mr-2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDate(lesson.date)}</span>
          <span className="mx-2">•</span>
          <span>{formatTime(lesson.date)}</span>
        </div>

        {/* Students */}
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <svg className="h-5 w-5 mr-2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span>
            {lesson.students.length > 0 ? (
              lesson.students.join(', ')
            ) : (
              <span className="text-gray-400 dark:text-gray-500 italic">暂无学生</span>
            )}
          </span>
        </div>

        {/* Tutor */}
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <svg className="h-5 w-5 mr-2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>
            {lesson.tutor ? (
              lesson.tutor
            ) : (
              <span className="text-gray-400 dark:text-gray-500 italic">未分配</span>
            )}
          </span>
        </div>

        {/* Status */}
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <svg className="h-5 w-5 mr-2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="capitalize">{lesson.status === 'Completed' ? '已完成' : lesson.status === 'Confirmed' ? '已确认' : '可预约'}</span>
        </div>
      </div>
    </div>
  );
};

export default LessonCard;