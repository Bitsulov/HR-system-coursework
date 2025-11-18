import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    id: 0,
    name: "",
    surname: "",
    secondName: "",
	role: ""
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUserInfo(state, action) {
            state.id = action.payload.id;
            state.name = action.payload.name;
            state.surname = action.payload.surname;
			state.secondName = action.payload.secondName;
			state.role = action.payload.role
        }
    }
});

export const { setUserInfo } = userSlice.actions;

export const userReducer = userSlice.reducer;
