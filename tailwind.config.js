/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5', // Indigo - Main brand color
        secondary: '#10B981', // Emerald - Success and positive actions
        accent: '#F59E0B', // Amber - Highlights and notifications
        light: '#F3F4F6',
        medium: '#6B7280',
        dark: '#1F2937',
        historic: '#6B7280', // Gray - Historic Lessons
        upcoming: '#4F46E5', // Indigo - Upcoming Lessons
        available: '#10B981', // Emerald - Available Lessons
        today: '#F59E0B', // Amber - Today's Lessons
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}