import { dayFromToday } from './dates'

// Sample data for the demo. Dates are worked out from today, so it never looks old.
function daysAgo(days) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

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
  task('t7', 'Email project guide', 'Project', 'High', dayFromToday(0), daysAgo(0)),
  task('t8', 'Install Jupyter', 'Programming', 'Low', '', daysAgo(0)),
  task('t9', 'Write SQL practice queries', 'Databases', 'Medium', '', daysAgo(1)),
  task('t10', 'Summarise lecture 6', 'Statistics', 'Low', '', daysAgo(2)),
  task('t11', 'Clean the survey dataset', 'Project', 'High', '', daysAgo(2)),
  task('t12', 'Practise matrix methods', 'Maths', 'Medium', '', daysAgo(2)),
  task('t13', 'Read regression notes', 'Machine Learning', 'Medium', '', daysAgo(4)),
  task('t14', 'Fix sorting program', 'Programming', 'High', '', daysAgo(5)),
  task('t15', 'Plan seminar topic', 'Machine Learning', 'Low', '', daysAgo(5)),
  task('t16', 'Solve probability exercises', 'Statistics', 'Medium', '', daysAgo(8)),
  task('t17', 'Draw the ER diagram', 'Databases', 'High', '', daysAgo(9)),
  task('t18', 'Submit project proposal', 'Project', 'High', '', daysAgo(9)),
  task('t19', 'Set up GitHub repository', 'Project', 'Low', '', daysAgo(12)),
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

const study = (id, subject, daysBack, minutes) => ({ id, subject, date: dayFromToday(-daysBack), minutes })

// Oldest first, the same order the database gives
export const demoStudySessions = [
  study('s1', 'Statistics', 12, 60),
  study('s2', 'Maths', 10, 90),
  study('s3', 'Databases', 9, 120),
  study('s4', 'Programming', 8, 45),
  study('s5', 'Machine Learning', 6, 75),
  study('s6', 'Maths', 5, 60),
  study('s7', 'Programming', 5, 90),
  study('s8', 'Statistics', 4, 40),
  study('s9', 'Databases', 2, 105),
  study('s10', 'Machine Learning', 1, 60),
  study('s11', 'Maths', 1, 75),
  study('s12', 'Statistics', 0, 50),
]
