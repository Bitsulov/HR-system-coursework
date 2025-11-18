import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    id: 0,
    name: "",
    surname: "",
    secondName: "",
	password: "",
	position: "",
	text: "",
	role: ""
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUserInfo(state, action) {
            if (action.payload.id !== undefined) state.id = action.payload.id;
			if (action.payload.name !== undefined) state.name = action.payload.name;
			if (action.payload.surname !== undefined) state.surname = action.payload.surname;
			if (action.payload.password !== undefined) state.password = action.payload.password;
			if (action.payload.secondName !== undefined) state.secondName = action.payload.secondName;
			if (action.payload.text !== undefined) state.text = action.payload.text;
			if (action.payload.role !== undefined) state.role = action.payload.role;
        }
    }
});

export const { setUserInfo } = userSlice.actions;

export const userReducer = userSlice.reducer;
