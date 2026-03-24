import Dexie from 'dexie';

export const db = new Dexie('SchoolDB');

db.version(2).stores({
  students: '++id, name, class, school',
  activities: '++id, studentId, date, session, lesson, type, notes, completed'
});

export const getStudents = () => db.students.toArray();
export const getActivities = (studentId) => db.activities.where({ studentId }).toArray();
export const addStudent = (s) => db.students.add(s);
export const updateStudent = (id, data) => db.students.update(id, data);
export const deleteStudent = (id) => db.students.delete(id);
export const addActivity = (a) => db.activities.add(a);
export const updateActivity = (id, data) => db.activities.update(id, data);
export const deleteActivity = (id) => db.activities.delete(id);
