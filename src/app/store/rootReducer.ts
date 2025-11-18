import { userReducer } from "entities/user/model/userSlice";
import { combineReducers } from "redux";

export const rootReducer = combineReducers({
	user: userReducer
});
