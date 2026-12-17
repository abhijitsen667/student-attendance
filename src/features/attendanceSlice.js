import {
  createSlice,
  createAsyncThunk,
  nanoid,
} from "@reduxjs/toolkit";

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (records) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 350)
    );

    return Array.isArray(records) ? records : [records];
  }
);

const upsertRecord = (state, record) => {
  const existing = state.records.find(
    (item) =>
      item.studentId === record.studentId &&
      item.subject === record.subject &&
      item.date === record.date
  );

  if (existing) {
    existing.status = record.status;
    existing.studentName = record.studentName;
  } else {
    state.records.push({
      id: nanoid(),
      ...record,
    });
  }
};

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
    loading: false,
    error: null,
  },

  reducers: {
    markAttendance: (state, action) => {
      upsertRecord(state, action.payload);
    },

    markManyAttendance: (state, action) => {
      action.payload.forEach((record) =>
        upsertRecord(state, record)
      );
    },

    updateAttendance: (state, action) => {
      const record = state.records.find(
        (item) => item.id === action.payload.id
      );

      if (record) {
        record.status = action.payload.status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );
    },

    clearAttendance: (state) => {
      state.records = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(saveAttendance.fulfilled, (state, action) => {
        state.loading = false;

        action.payload.forEach((record) =>
          upsertRecord(state, record)
        );
      })

      .addCase(saveAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  markAttendance,
  markManyAttendance,
  updateAttendance,
  deleteAttendance,
  clearAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;