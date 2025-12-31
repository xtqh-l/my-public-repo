import { Lesson } from '../types';

export const mockLessons: Lesson[] = [
  // Historic Lessons
  {
    id: '1',
    date: '2025-12-30T14:00:00',
    type: 'Historic',
    subject: 'Math - Algebra Fundamentals',
    students: ['Alice Smith', 'Bob Johnson'],
    tutor: 'Mr. Williams',
    status: 'Completed'
  },
  {
    id: '2',
    date: '2025-12-30T16:00:00',
    type: 'Historic',
    subject: 'English - Essay Writing',
    students: ['Charlie Davis'],
    tutor: 'Ms. Brown',
    status: 'Completed'
  },
  {
    id: '3',
    date: '2025-12-29T10:00:00',
    type: 'Historic',
    subject: 'Physics - Mechanics',
    students: ['David Wilson', 'Emma Brown'],
    tutor: 'Dr. Wilson',
    status: 'Completed'
  },
  
  // Today's Lessons (Dec 31, 2025)
  {
    id: '4',
    date: '2025-12-31T09:00:00',
    type: 'Today',
    subject: 'Physics - Thermodynamics',
    students: ['Diana Evans', 'Ethan Moore'],
    tutor: 'Dr. Wilson',
    status: 'Confirmed'
  },
  {
    id: '5',
    date: '2025-12-31T11:00:00',
    type: 'Today',
    subject: 'Chemistry - Organic Compounds',
    students: ['Fiona Taylor'],
    tutor: 'Dr. Anderson',
    status: 'Confirmed'
  },
  
  // Upcoming Lessons
  {
    id: '6',
    date: '2026-01-01T10:00:00',
    type: 'Upcoming',
    subject: 'History - World War II',
    students: ['George Clark', 'Hannah Martinez'],
    tutor: 'Mr. Thompson',
    status: 'Confirmed'
  },
  {
    id: '7',
    date: '2026-01-02T14:00:00',
    type: 'Upcoming',
    subject: 'Biology - Cell Structure',
    students: ['Ian Wright', 'Julia Chen'],
    tutor: 'Ms. Davis',
    status: 'Confirmed'
  },
  {
    id: '8',
    date: '2026-01-03T16:00:00',
    type: 'Upcoming',
    subject: 'Math - Calculus I',
    students: ['Kevin Lee', 'Lisa Wang'],
    tutor: 'Mr. Williams',
    status: 'Confirmed'
  },
  
  // Available Lessons (open slots)
  {
    id: '9',
    date: '2026-01-04T09:00:00',
    type: 'Available',
    subject: 'English - Literature Analysis',
    students: [],
    tutor: null,
    status: 'Available'
  },
  {
    id: '10',
    date: '2026-01-04T11:00:00',
    type: 'Available',
    subject: 'Physics - Electricity',
    students: [],
    tutor: null,
    status: 'Available'
  },
  {
    id: '11',
    date: '2026-01-05T10:00:00',
    type: 'Available',
    subject: 'Chemistry - Chemical Reactions',
    students: [],
    tutor: null,
    status: 'Available'
  },
  {
    id: '12',
    date: '2026-01-05T14:00:00',
    type: 'Available',
    subject: 'History - Ancient Civilizations',
    students: [],
    tutor: null,
    status: 'Available'
  },
  {
    id: '13',
    date: '2026-01-06T13:00:00',
    type: 'Available',
    subject: 'Biology - Genetics',
    students: [],
    tutor: null,
    status: 'Available'
  }
];