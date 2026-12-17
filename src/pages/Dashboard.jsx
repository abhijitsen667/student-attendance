import { useSelector } from "react-redux";
import StatCard from "../components/StatCard";

import {
  selectAllStudentStats,
  selectAttendanceSummary,
} from "../selectors/attendanceSelectors";

function Dashboard() {
  const students = useSelector((state) => state.students.students);

  const stats = useSelector(selectAttendanceSummary);
  const studentStats = useSelector(selectAllStudentStats);

  const threshold = useSelector(
    (state) => state.filters.threshold
  );

  const lowAttendance = studentStats.filter(
    (student) =>
      student.total > 0 &&
      student.percentage < threshold
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Attendance Dashboard</h1>
          <p className="muted">
            Student attendance overview and statistics.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Total Students" value={students.length} icon="👥" />
        <StatCard label="Present" value={stats.present} icon="✓" />
        <StatCard label="Absent" value={stats.absent} icon="✕" />
        <StatCard label="Internship Placed" value={stats.internship} icon="🎓" />
        <StatCard label="Official Engagement" value={stats.engagement} icon="📋" />
      </div>

      <section className="panel">
        <h2>Overall Attendance</h2>

        <div className="big-number">{stats.percentage}%</div>

        <div className="progress">
          <span style={{ width: `${stats.percentage}%` }} />
        </div>

        <p className="muted">
          {stats.present} Present · {stats.absent} Absent ·{" "}
          {stats.internship} Placed · {stats.engagement} Engagement
        </p>
      </section>

      <section className="panel">
        <h2>Low Attendance Alerts</h2>

        <p className="muted">
          Students below {threshold}% attendance
        </p>

        {lowAttendance.length ? (
          lowAttendance.map((student) => (
            <div className="alert-row" key={student.id}>
              <span>
                {student.name}
                <small>{student.studentId}</small>
              </span>
              <b className="warning">{student.percentage}%</b>
            </div>
          ))
        ) : (
          <p className="empty">
            No students below the attendance threshold.
          </p>
        )}
      </section>

      <section className="panel">
        <h2>Individual Attendance</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Total Classes</th>
                <th>Present</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>
              {studentStats.map((student) => (
                <tr key={student.id}>
                  <td>
                    {student.name}
                    <small className="subline">
                      {student.studentId}
                    </small>
                  </td>
                  <td>{student.total}</td>
                  <td>{student.present}</td>
                  <td>
                    {student.total ? `${student.percentage}%` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default Dashboard;