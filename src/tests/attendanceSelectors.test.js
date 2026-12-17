import { describe, it, expect } from "vitest";

import {
  selectAttendanceSummary,
  selectStudentAttendance,
} from "../selectors/attendanceSelectors";

describe("Attendance Selectors", () => {
  it("calculates attendance totals", () => {
    const state = {
      attendance: {
        records: [
          { studentId: "1", status: "P", date: "2026-12-17", subject: "React" },
          { studentId: "2", status: "A", date: "2026-12-17", subject: "React" },
          { studentId: "3", status: "PL", date: "2026-12-17", subject: "React" },
          { studentId: "4", status: "E", date: "2026-12-17", subject: "React" },
        ],
      },
      filters: {
        subject: "All",
        date: "",
        startDate: "",
        endDate: "",
        search: "",
        semester: "All",
      },
    };

    const result = selectAttendanceSummary(state);

    expect(result.present).toBe(1);
    expect(result.absent).toBe(1);
    expect(result.placed).toBe(1);
    expect(result.engagement).toBe(1);
  });

  it("calculates individual attendance percentage", () => {
    const state = {
      students: {
        students: [
          {
            id: "1",
            studentId: "STU001",
            name: "Rahul",
          },
        ],
      },
      attendance: {
        records: [
          { studentId: "STU001", status: "P" },
          { studentId: "STU001", status: "A" },
        ],
      },
    };

    const result = selectStudentAttendance(state);

    expect(result[0].percentage).toBe(50);
  });
});