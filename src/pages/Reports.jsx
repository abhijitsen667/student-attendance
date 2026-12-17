import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { setFilter } from "../features/filtersSlice";

import {
  selectFilteredRecords,
  selectStudentAttendance,
} from "../selectors/attendanceSelectors";

function Reports() {
  const dispatch = useDispatch();

  const filters = useSelector((state) => state.filters);

  const records = useSelector(selectFilteredRecords);

  const students = useSelector(
    (state) => state.students.students
  );

  const subjects = useSelector(
    (state) => state.subjects.items
  );

  const studentStats = useSelector(
    selectStudentAttendance
  );

  const changeFilter = (name, value) => {
    dispatch(setFilter({ name, value }));
  };

  const chartData = useMemo(() => {
    const groups = {};

    records.forEach((record) => {
      if (!groups[record.date]) {
        groups[record.date] = {
          date: record.date,
          present: 0,
          absent: 0,
          placed: 0,
          engagement: 0,
        };
      }

      const key = {
        P: "present",
        A: "absent",
        PL: "placed",
        E: "engagement",
      }[record.status];

      groups[record.date][key]++;
    });

    return Object.values(groups).sort(
      (a, b) => a.date.localeCompare(b.date)
    );
  }, [records]);

  const pieData = [
    {
      name: "Present",
      value: records.filter((r) => r.status === "P").length,
    },
    {
      name: "Absent",
      value: records.filter((r) => r.status === "A").length,
    },
    {
      name: "Placed",
      value: records.filter((r) => r.status === "PL").length,
    },
    {
      name: "Engagement",
      value: records.filter((r) => r.status === "E").length,
    },
  ];

  const exportCSV = () => {
    const rows = [
      [
        "Date",
        "Student ID",
        "Student Name",
        "Subject",
        "Semester",
        "Section",
        "Status",
      ],
      ...records.map((record) => [
        record.date,
        record.studentId,
        record.studentName || "",
        record.subject,
        record.semester || "",
        record.section || "",
        record.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const clearReportFilters = () => {
    changeFilter("search", "");
    changeFilter("subject", "All");
    changeFilter("semester", "All");
    changeFilter("startDate", "");
    changeFilter("endDate", "");
    changeFilter("date", "");
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ANALYTICS</p>
          <h1>Attendance Reports</h1>
          <p className="muted">
            View, analyze and export attendance records.
          </p>
        </div>

        <button className="primary" onClick={exportCSV}>
          ↓ Export CSV
        </button>
      </div>

      <section className="panel">
        <h2>Report Filters</h2>

        <div className="filter-row">
          <label>
            Student
            <select
              value={filters.search}
              onChange={(e) =>
                changeFilter("search", e.target.value)
              }
            >
              <option value="">All Students</option>

              {students.map((student) => (
                <option
                  key={student.id}
                  value={student.studentId}
                >
                  {student.studentId} - {student.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Subject
            <select
              value={filters.subject}
              onChange={(e) =>
                changeFilter("subject", e.target.value)
              }
            >
              <option>All</option>

              {subjects.map((subject) => (
                <option key={subject}>{subject}</option>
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
            From Date
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                changeFilter("startDate", e.target.value)
              }
            />
          </label>

          <label>
            To Date
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                changeFilter("endDate", e.target.value)
              }
            />
          </label>
        </div>

        <div className="filter-row">
          <label>
            Attendance Threshold (%)
            <input
              type="number"
              min="0"
              max="100"
              value={filters.threshold}
              onChange={(e) =>
                changeFilter(
                  "threshold",
                  Number(e.target.value)
                )
              }
            />
          </label>

          <button
            className="secondary align-end"
            onClick={clearReportFilters}
          >
            Clear Filters
          </button>
        </div>
      </section>

      <div className="two-col">
        <section className="panel">
          <h2>Daily / Monthly Attendance</h2>

          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="present"
                  fill="#16a37a"
                  name="Present"
                />

                <Bar
                  dataKey="absent"
                  fill="#e05c68"
                  name="Absent"
                />

                <Bar
                  dataKey="placed"
                  fill="#6485df"
                  name="Placed"
                />

                <Bar
                  dataKey="engagement"
                  fill="#e2a33b"
                  name="Engagement"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel">
          <h2>Attendance Distribution</h2>

          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={95}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={[
                        "#16a37a",
                        "#e05c68",
                        "#6485df",
                        "#e2a33b",
                      ][index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="panel">
        <h2>Attendance Records</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Student ID</th>
                <th>Student</th>
                <th>Subject</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td>{record.date}</td>
                  <td>{record.studentId}</td>
                  <td>
                    {record.studentName ||
                      students.find(
                        (s) =>
                          s.studentId === record.studentId
                      )?.name ||
                      "—"}
                  </td>
                  <td>{record.subject}</td>
                  <td>{record.semester || "—"}</td>
                  <td>{record.section || "—"}</td>
                  <td><b>{record.status}</b></td>
                </tr>
              ))}
            </tbody>
          </table>

          {records.length === 0 && (
            <div className="empty">
              No attendance records found.
            </div>
          )}
        </div>
      </section>

      <section className="panel">
        <h2>Students Below Threshold</h2>

        {studentStats
          .filter(
            (student) =>
              student.total > 0 &&
              student.percentage < filters.threshold
          )
          .map((student) => (
            <div className="alert-row" key={student.id}>
              <span>{student.name}</span>
              <b className="warning">
                {student.percentage}%
              </b>
            </div>
          ))}
      </section>
    </>
  );
}

export default Reports;