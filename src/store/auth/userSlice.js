import { createSlice } from '@reduxjs/toolkit'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import { encryptData } from 'utilities/Store_data';

const user_data = encryptData(SCHOOL_DATA_ENCRYPTION_KEY, JSON.stringify({
    avatar: '',
    userName: '',
    authority: [],
    email: ''
}));

export const initialState = user_data;

export const userSlice = createSlice({
    name: 'auth/user',
    initialState,
    reducers: {
        setUser: (_, action) => action.payload,
        userLoggedOut: () => initialState,
    },
})

export const { setUser } = userSlice.actions

export default userSlice.reducer