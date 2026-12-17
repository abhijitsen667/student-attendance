import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  department: "All",
  semester: "All",
  section: "All",
  subject: "All",
  date: new Date().toISOString().slice(0, 10),
  startDate: "",
  endDate: "",
  threshold: 45,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setFilter: (state, action) => {
      state[action.payload.name] = action.payload.value;
    },

    setFilters: (state, action) => {
      Object.assign(state, action.payload);
    },

    resetFilters: () => initialState,
  },
});

export const {
  setFilter,
  setFilters,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;