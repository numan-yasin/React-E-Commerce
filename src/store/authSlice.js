import { createSlice } from "@reduxjs/toolkit";

const initialUser = localStorage.getItem("user") 
  ? JSON.parse(localStorage.getItem("user")) 
  : null;

const initialIsLoggedIn = localStorage.getItem("isLoggedIn") === "true";

const initialState = {
  isLoggedIn: initialIsLoggedIn,
  user: initialUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
