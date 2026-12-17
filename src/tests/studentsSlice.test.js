import { describe, it, expect } from "vitest";

import reducer, {
  addStudent,
  deleteStudent,
} from "../features/studentsSlice";

describe("Students Redux Slice", () => {
  it("adds a student", () => {
    const state = reducer(
      undefined,
      addStudent({
        studentId: "STU001",
        name: "Rahul",
        department: "BCA",
        semester: "7",
        section: "A",
        email: "rahul@gmail.com",
      })
    );

    expect(state.students).toHaveLength(1);
    expect(state.students[0].name).toBe("Rahul");
  });

  it("deletes a student", () => {
    let state = reducer(
      undefined,
      addStudent({
        studentId: "STU001",
        name: "Rahul",
      })
    );

    const id = state.students[0].id;

    state = reducer(state, deleteStudent(id));

    expect(state.students).toHaveLength(0);
  });
});