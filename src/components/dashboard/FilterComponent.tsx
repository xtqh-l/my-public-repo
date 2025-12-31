import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import useLessonStore from '../../stores/lessonStore';
import { getUniqueMonths, formatMonthKey } from '../../utils/dateUtils';

const FilterComponent: React.FC = () => {
  const { lessons, filter, setFilter, resetFilter } = useLessonStore();
  const [startDate, setStartDate] = useState<Date | null>(filter.startDate);
  const [endDate, setEndDate] = useState<Date | null>(filter.endDate);

  // Get unique months from lessons
  const uniqueMonths = getUniqueMonths(lessons).sort().reverse();

  // Handle month change
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedMonth = e.target.value === 'all' ? null : e.target.value;
    setFilter({ selectedMonth });
  };

  // Handle date range change
  const handleStartDateChange = (date: Date | null) => {
    setStartDate(date);
    setFilter({ startDate: date });
  };

  const handleEndDateChange = (date: Date | null) => {
    setEndDate(date);
    setFilter({ endDate: date });
  };

  // Handle reset filter
  const handleResetFilter = () => {
    setStartDate(null);
    setEndDate(null);
    resetFilter();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">筛选课程</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Month Filter */}
        <div className="space-y-2">
          <label htmlFor="month" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            月份
          </label>
          <select
            id="month"
            value={filter.selectedMonth || 'all'}
            onChange={handleMonthChange}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">所有月份</option>
            {uniqueMonths.map(monthKey => (
              <option key={monthKey} value={monthKey}>
                {formatMonthKey(monthKey)}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range Filter - Start Date */}
        <div className="space-y-2">
          <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            开始日期
          </label>
          <DatePicker
            id="start-date"
            selected={startDate}
            onChange={handleStartDateChange}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholderText="选择开始日期"
          />
        </div>

        {/* Date Range Filter - End Date */}
        <div className="space-y-2">
          <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            结束日期
          </label>
          <DatePicker
            id="end-date"
            selected={endDate}
            onChange={handleEndDateChange}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate || undefined}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholderText="选择结束日期"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex justify-end space-x-3">
        <button
          onClick={handleResetFilter}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
        >
          重置筛选
        </button>
      </div>
    </div>
  );
};

export default FilterComponent;