const statuses = [
  ["P", "Present"],
  ["A", "Absent"],
  ["PL", "Internship Placed"],
  ["E", "Official Engagement"],
];

function AttendanceTable({
  students,
  records,
  onMark,
  subject,
  date,
}) {
  if (!students.length) {
    return (
      <div className="empty">
        No students found for this class.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Attendance Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            const record = records.find(
              (r) =>
                r.studentId === student.studentId &&
                r.subject === subject &&
                r.date === date
            );

            return (
              <tr key={student.id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>
                  <div className="status-group">
                    {statuses.map(([value, label]) => (
                      <button
                        key={value}
                        className={`status-btn ${
                          record?.status === value
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          onMark({
                            studentId: student.studentId,
                            studentName: student.name,
                            subject,
                            date,
                            status: value,
                            semester: student.semester,
                            section: student.section,
                          })
                        }
                      >
                        {value}
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;