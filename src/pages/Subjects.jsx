import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addSubject,
  deleteSubject,
} from "../features/subjectsSlice";

function Subjects() {
  const [name, setName] = useState("");

  const dispatch = useDispatch();

  const subjects = useSelector(
    (state) => state.subjects.items
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      dispatch(addSubject(name));
      setName("");
    }
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACADEMIC SETUP</p>
          <h1>Manage Subjects</h1>
          <p className="muted">
            Add and remove attendance subjects.
          </p>
        </div>
      </div>

      <section className="panel">
        <h2>Add New Subject</h2>

        <form
          className="inline-form"
          onSubmit={handleSubmit}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter subject name"
            required
          />

          <button className="primary">
            Add Subject
          </button>
        </form>

        <div className="subject-list">
          {subjects.map((subject) => (
            <div className="subject-item" key={subject}>
              <span>📘 {subject}</span>

              <button
                className="small danger"
                onClick={() =>
                  dispatch(deleteSubject(subject))
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Subjects;