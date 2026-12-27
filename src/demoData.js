import { dayFromToday } from './dates'

// Sample data for the demo. Dates are worked out from today, so it never looks old.
const now = new Date().toISOString()

const task = (id, title, subject, priority, due, completedAt = null) => ({
  id,
  title,
  subject,
  priority,
  due,
  completedAt,
})

export const demoTasks = [
  task('t1', 'Submit library book request', 'General', 'Low', dayFromToday(-1)),
  task('t2', 'Linear algebra problem set', 'Maths', 'High', dayFromToday(0)),
  task('t3', 'Finish Python lab record', 'Programming', 'Medium', dayFromToday(0)),
  task('t4', 'Read chapter 3', 'Statistics', 'Low', dayFromToday(2)),
  task('t5', 'Prepare seminar slides', 'Machine Learning', 'High', dayFromToday(4)),
  task('t6', 'Revise SQL joins', 'Databases', 'Medium', ''),
  task('t7', 'Email project guide', 'Project', 'High', dayFromToday(0), now),
  task('t8', 'Install Jupyter', 'Programming', 'Low', '', now),
]

const lesson = (id, subject, day, start, end, room) => ({ id, subject, day, start, end, room })

export const demoClasses = [
  lesson('c1', 'Maths', 1, '09:30', '10:30', 'Room 12'),
  lesson('c2', 'Programming lab', 1, '11:00', '13:00', 'Lab 2'),
  lesson('c3', 'Statistics', 2, '10:30', '11:30', 'Room 8'),
  lesson('c4', 'Machine Learning', 3, '09:30', '11:00', 'Room 12'),
  lesson('c5', 'Databases', 4, '11:00', '12:00', 'Lab 1'),
  lesson('c6', 'Guest lecture', 4, '11:30', '12:30', 'Main hall'), // Overlaps, to show the warning
  lesson('c7', 'Project meeting', 5, '14:00', '15:00', ''),
]

const deadline = (id, title, subject, type, date) => ({ id, title, subject, type, date })

export const demoDeadlines = [
  deadline('d1', 'Database assignment', 'Databases', 'Assignment', dayFromToday(2)),
  deadline('d2', 'Statistics mid-term', 'Statistics', 'Exam', dayFromToday(6)),
  deadline('d3', 'Mini project report', 'Project', 'Project', dayFromToday(15)),
  deadline('d4', 'Maths quiz', 'Maths', 'Exam', dayFromToday(-5)),
]
