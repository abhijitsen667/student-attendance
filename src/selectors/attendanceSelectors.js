import { createSelector } from "@reduxjs/toolkit";

// Basic selectors
export const selectStudents = (state) =>
  state.students.students;

const selectAttendance = (state) =>
  state.attendance.records;

const selectFilters = (state) =>
  state.filters;

// Filter students
export const selectFilteredStudents = createSelector(
  [selectStudents, selectFilters],
  (students, filters) => {
    return students.filter((student) => {
      const search = filters.search?.toLowerCase() || "";

      const matchesSearch =
        student.name?.toLowerCase().includes(search) ||
        student.studentId?.toLowerCase().includes(search);

      const matchesDepartment =
        !filters.department ||
        student.department === filters.department;

      const matchesSemester =
        !filters.semester ||
        String(student.semester) === String(filters.semester);

      const matchesSection =
        !filters.section ||
        student.section === filters.section;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester &&
        matchesSection
      );
    });
  }
);

// Filter attendance records
export const selectFilteredRecords = createSelector(
  [selectAttendance, selectFilters],
  (records, filters) => {
    return records.filter((record) => {
      const search = filters.search?.toLowerCase() || "";

      const matchesSearch =
        !search ||
        record.studentId?.toLowerCase().includes(search) ||
        record.studentName?.toLowerCase().includes(search);

      const matchesSubject =
        !filters.subject ||
        record.subject === filters.subject;

      const matchesDate =
        !filters.date ||
        record.date === filters.date;

      return (
        matchesSearch &&
        matchesSubject &&
        matchesDate
      );
    });
  }
);

// Overall attendance summary
export const selectAttendanceSummary = createSelector(
  [selectAttendance],
  (records) => {
    const present = records.filter(
      (r) => r.status === "P"
    ).length;

    const absent = records.filter(
      (r) => r.status === "A"
    ).length;

    const internship = records.filter(
      (r) => r.status === "PL"
    ).length;

    const engagement = records.filter(
      (r) => r.status === "E"
    ).length;

    const total =
      present + absent + internship + engagement;

    return {
      present,
      absent,
      internship,
      placed: internship,
      engagement,
      total,
      percentage: total
        ? Math.round(
            ((present + engagement) / total) * 100
          )
        : 0,
    };
  }
);

// Attendance statistics for all students
export const selectAllStudentStats = createSelector(
  [selectStudents, selectAttendance],
  (students, records) => {
    return students.map((student) => {
      const studentRecords = records.filter(
        (record) =>
          record.studentId === student.studentId
      );

      const countedRecords = studentRecords.filter(
        (record) =>
          record.status === "P" ||
          record.status === "A"
      );

      const present = countedRecords.filter(
        (record) => record.status === "P"
      ).length;

      return {
        ...student,
        id: student.id || student.studentId,
        total: countedRecords.length,
        present,
        percentage: countedRecords.length
          ? Math.round(
              (present / countedRecords.length) * 100
            )
          : 0,
      };
    });
  }
);

// Attendance statistics for one student
export const selectStudentAttendance = createSelector(
  [selectAttendance, (_, studentId) => studentId],
  (records, studentId) => {
    const studentRecords = records.filter(
      (record) => record.studentId === studentId
    );

    const countedRecords = studentRecords.filter(
      (record) =>
        record.status === "P" ||
        record.status === "A"
    );

    const present = countedRecords.filter(
      (record) => record.status === "P"
    ).length;

    return {
      total: countedRecords.length,
      present,
      percentage: countedRecords.length
        ? Math.round(
            (present / countedRecords.length) * 100
          )
        : 0,
    };
  }
);