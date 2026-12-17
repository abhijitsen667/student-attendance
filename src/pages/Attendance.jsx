import { useDispatch, useSelector } from "react-redux";

import AttendanceTable from "../components/AttendanceTable";

import {
  markAttendance,
} from "../features/attendanceSlice";

import {
  setFilter,
} from "../features/filtersSlice";

import {
  selectStudents,
} from "../selectors/attendanceSelectors";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(selectStudents);

  const records = useSelector(
    (state) => state.attendance.records
  );

  const subjects = useSelector(
    (state) => state.subjects.items
  );

  const filters = useSelector(
    (state) => state.filters
  );

  const selectedSubject =
    filters.subject === "All"
      ? subjects[0] || ""
      : filters.subject;

  const classStudents = students.filter(
    (student) =>
      (filters.semester === "All" ||
        student.semester === filters.semester) &&
      (filters.section === "All" ||
        student.section === filters.section)
  );

  const selectedRecords = records.filter(
    (record) =>
      record.subject === selectedSubject &&
      record.date === filters.date
  );

  const changeFilter = (name, value) => {
    dispatch(setFilter({ name, value }));
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">CLASS REGISTER</p>
          <h1>Mark Attendance</h1>
          <p className="muted">
            Select date, subject, semester and section.
          </p>
        </div>
      </div>

      <section className="panel">
        <div className="filter-row attendance-filters">
          <label>
            Date
            <input
              type="date"
              value={filters.date}
              onChange={(e) =>
                changeFilter("date", e.target.value)
              }
            />
          </label>

          <label>
            Subject
            <select
              value={selectedSubject}
              onChange={(e) =>
                changeFilter("subject", e.target.value)
              }
            >
              {subjects.map((subject) => (
                <option key={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </label>

          <label>
            Semester
            <select
              value={filters.semester}
              onChange={(e) =>
                changeFilter("semester", e.target.value)
              }
            >
              <option>All</option>
              {["1","2","3","4","5","6","7","8"].map(
                (semester) => (
                  <option key={semester}>
                    {semester}
                  </option>
                )
              )}
            </select>
          </label>

          <label>
            Section
            <select
              value={filters.section}
              onChange={(e) =>
                changeFilter("section", e.target.value)
              }
            >
              <option>All</option>
              {[...new Set(
                students.map((s) => s.section)
              )].map((section) => (
                <option key={section}>
                  {section}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="section-title">
          <h2>Class Student List</h2>

          <span className="count-pill">
            {selectedRecords.length} / {classStudents.length} Marked
          </span>
        </div>

        <AttendanceTable
          students={classStudents}
          records={records}
          subject={selectedSubject}
          date={filters.date}
          onMark={(record) =>
            dispatch(markAttendance(record))
          }
        />

        <p className="hint">
          P = Present | A = Absent | PL = Internship Placed |
          E = Official Engagement.
          Selecting a status again updates the existing record.
        </p>
      </section>
    </>
  );
}

export default Attendance;