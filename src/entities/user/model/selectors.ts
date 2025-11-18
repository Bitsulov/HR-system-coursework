import type { RootState } from 'app/store';
import { createSelector } from '@reduxjs/toolkit';

export const selectUser = (state: RootState) => state.user;
export const selectUserInfo = createSelector([selectUser], user => {
    return {
        id: user.id,
        name: user.name,
        surname: user.surname,
		secondName: user.secondName,
		password: user.password,
		position: user.position,
		text: user.text,
		role: user.role
    };
});
