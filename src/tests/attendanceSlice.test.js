import { describe, it, expect } from "vitest";

import reducer, {
  markAttendance,
  updateAttendance,
} from "../features/attendanceSlice";

describe("Attendance Redux Slice", () => {
  it("prevents duplicate attendance entries", () => {
    let state = reducer(undefined, { type: "@@INIT" });

    const record = {
      studentId: "STU001",
      subject: "React",
      date: "2026-12-17",
      status: "P",
    };

    state = reducer(state, markAttendance(record));

    state = reducer(
      state,
      markAttendance({
        ...record,
        status: "A",
      })
    );

    expect(state.records).toHaveLength(1);
    expect(state.records[0].status).toBe("A");
  });

  it("updates attendance", () => {
    let state = reducer(undefined, { type: "@@INIT" });

    state = reducer(
      state,
      markAttendance({
        studentId: "STU001",
        subject: "React",
        date: "2026-12-17",
        status: "P",
      })
    );

    const id = state.records[0].id;

    state = reducer(
      state,
      updateAttendance({
        id,
        status: "E",
      })
    );

    expect(state.records[0].status).toBe("E");
  });
});