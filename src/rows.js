// The database and the app name a few things differently. These convert between them.
// toRow may get only some of the fields. Any it does not get stay undefined,
// and undefined fields are not sent, so they are left unchanged.

export const taskRows = {
  fromRow: (row) => ({
    id: row.id,
    title: row.title,
    subject: row.subject,
    priority: row.priority,
    due: row.due_date ?? '',
    completedAt: row.completed_at,
  }),
  toRow: ({ title, subject, priority, due, completedAt }) => ({
    title,
    subject,
    priority,
    due_date: due === '' ? null : due,
    completed_at: completedAt,
  }),
}

export const classRows = {
  fromRow: (row) => ({
    id: row.id,
    subject: row.subject,
    day: row.day,
    start: row.start_time.slice(0, 5), // '09:30:00' becomes '09:30'
    end: row.end_time.slice(0, 5),
    room: row.room,
  }),
  toRow: ({ subject, day, start, end, room }) => ({ subject, day, start_time: start, end_time: end, room }),
}

export const deadlineRows = {
  fromRow: (row) => ({
    id: row.id,
    title: row.title,
    subject: row.subject,
    type: row.type,
    date: row.due_date,
  }),
  toRow: ({ title, subject, type, date }) => ({ title, subject, type, due_date: date }),
}

export const studyRows = {
  fromRow: (row) => ({
    id: row.id,
    subject: row.subject,
    date: row.study_date,
    minutes: row.minutes,
  }),
  toRow: ({ subject, date, minutes }) => ({ subject, study_date: date, minutes }),
}
