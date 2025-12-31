import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLessonStore from '../stores/lessonStore';
import { useAuthStore } from '../stores/authStore';
import { formatDate, formatTime } from '../utils/dateUtils';
import { Lesson } from '../types';

interface Student {
  name: string;
  lessons: any[];
}

const StudentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { lessons, isLoading, error, fetchLessons } = useLessonStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);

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

  // Extract and process student data from lessons
  useEffect(() => {
    const studentMap = new Map<string, any[]>();

    // Group lessons by student
    lessons.forEach((lesson: Lesson) => {
      lesson.students.forEach((studentName: string) => {
        if (!studentMap.has(studentName)) {
          studentMap.set(studentName, []);
        }
        studentMap.get(studentName)?.push(lesson);
      });
    });

    // Convert map to array of students
    const students: Student[] = Array.from(studentMap.entries()).map(([name, studentLessons]) => ({
      name,
      lessons: studentLessons
    }));

    // Sort students alphabetically
    students.sort((a, b) => a.name.localeCompare(b.name));

    // Filter students based on search term
    if (searchTerm) {
      const filtered = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [lessons, searchTerm]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">学生</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">在此查看和管理您的学生及其课程信息。</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="搜索学生..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">正在加载学生信息...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 mb-6">
          <p className="text-red-600 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* No Students Found */}
      {!isLoading && !error && filteredStudents.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col items-center justify-center">
          <svg className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          {searchTerm ? (
            <>
              <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">未找到匹配的学生</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">尝试使用不同的搜索词。</p>
            </>
          ) : (
            <>
              <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">暂无学生信息</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">加入课程后，学生信息将显示在此处。</p>
            </>
          )}
        </div>
      )}

      {/* Student List */}
      {!isLoading && !error && filteredStudents.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredStudents.map((student, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              {/* Student Header */}
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{student.name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {student.lessons.length} 节课程
                </p>
              </div>

              {/* Student Lessons */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {student.lessons.map((lesson) => (
                  <div key={lesson.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">{lesson.subject}</h3>
                        <div className="flex items-center mt-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 mr-4">
                            {formatDate(lesson.date)}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatTime(lesson.date)}
                          </span>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${lesson.type === 'Today' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : lesson.type === 'Upcoming' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200' : lesson.type === 'Historic' ? 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300' : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200'}`}>
                        {lesson.type === 'Today' ? '今日' : lesson.type === 'Upcoming' ? '即将到来' : lesson.type === 'Historic' ? '历史' : '可预约'}
                      </span>
                    </div>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${lesson.status === 'Confirmed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : lesson.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200'}`}>
                        {lesson.status === 'Confirmed' ? '已确认' : lesson.status === 'Completed' ? '已完成' : '可预约'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentsPage;