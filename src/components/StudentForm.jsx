import { useEffect, useState } from "react";

const emptyForm = {
  studentId: "",
  name: "",
  department: "Computer Science",
  semester: "7",
  section: "A",
  email: "",
};

function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);

  useEffect(() => {
    setForm(initial || emptyForm);
  }, [initial]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);

    if (!initial) {
      setForm(emptyForm);
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>
        Student ID
        <input
          name="studentId"
          value={form.studentId}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Full Name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Department
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Semester
        <select
          name="semester"
          value={form.semester}
          onChange={handleChange}
        >
          {["1", "2", "3", "4", "5", "6", "7", "8"].map(
            (value) => (
              <option key={value} value={value}>
                {value}
              </option>
            )
          )}
        </select>
      </label>

      <label>
        Section
        <input
          name="section"
          value={form.section}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>

      <div className="form-actions">
        <button className="primary">
          {initial ? "Update Student" : "Add Student"}
        </button>

        {initial && (
          <button
            type="button"
            className="secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;