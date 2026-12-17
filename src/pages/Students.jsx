import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/studentsSlice";

import { setFilter } from "../features/filtersSlice";

import {
  selectFilteredStudents,
} from "../selectors/attendanceSelectors";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);
  const allStudents = useSelector(
    (state) => state.students.students
  );

  const filters = useSelector(
    (state) => state.filters
  );

  const [editing, setEditing] = useState(null);

  const departments = useMemo(
    () => [
      "All",
      ...new Set(
        allStudents.map((student) => student.department)
      ),
    ],
    [allStudents]
  );

  const handleSave = (data) => {
    const duplicate = allStudents.some(
      (student) =>
        student.studentId.toLowerCase() ===
          data.studentId.toLowerCase() &&
        student.id !== editing?.id
    );

    if (duplicate) {
      alert("Student ID already exists!");
      return;
    }

    if (editing) {
      dispatch(
        updateStudent({
          ...data,
          id: editing.id,
        })
      );

      setEditing(null);
    } else {
      dispatch(addStudent(data));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      dispatch(deleteStudent(id));
    }
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">STUDENT DIRECTORY</p>
          <h1>Student Management</h1>
          <p className="muted">
            Add, edit, search and manage students.
          </p>
        </div>

        <span className="count-pill">
          {allStudents.length} Students
        </span>
      </div>

      <section className="panel">
        <h2>
          {editing ? "Edit Student" : "Add New Student"}
        </h2>

        <StudentForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      </section>

      <section className="panel">
        <div className="section-title">
          <h2>Student Records</h2>

          <input
            className="search"
            placeholder="Search name or student ID..."
            value={filters.search}
            onChange={(e) =>
              dispatch(
                setFilter({
                  name: "search",
                  value: e.target.value,
                })
              )
            }
          />
        </div>

        <div className="filter-row">
          <label>
            Department
            <select
              value={filters.department}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    name: "department",
                    value: e.target.value,
                  })
                )
              }
            >
              {departments.map((department) => (
                <option key={department}>
                  {department}
                </option>
              ))}
            </select>
          </label>

          <label>
            Semester
            <select
              value={filters.semester}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    name: "semester",
                    value: e.target.value,
                  })
                )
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
                dispatch(
                  setFilter({
                    name: "section",
                    value: e.target.value,
                  })
                )
              }
            >
              <option>All</option>
              {[...new Set(
                allStudents.map((s) => s.section)
              )].map((section) => (
                <option key={section}>
                  {section}
                </option>
              ))}
            </select>
          </label>
        </div>

        <StudentTable
          students={students}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </section>
    </>
  );
}

export default Students;