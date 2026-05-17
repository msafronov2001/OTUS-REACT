import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user:
        JSON.parse(
            localStorage.getItem('user')
        ) || null,

    token:
        localStorage.getItem('token') ||
        null,

    isAuthenticated:
        !!localStorage.getItem('token'),
};

const authSlice = createSlice({
    name: 'auth',

    initialState,

    reducers: {
        login: (state, action) => {
            console.log('login');
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;

            localStorage.setItem('user', JSON.stringify(action.payload.user));
            localStorage.setItem('token', action.payload.token);
        },

        register: (state, action) => {
            console.log('register');
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;

            localStorage.setItem('user', JSON.stringify(action.payload.user));
            localStorage.setItem('token', action.payload.token);
        },

        logout: (state) => {
            console.log('logout');
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            localStorage.removeItem('user');
            localStorage.removeItem('token');
        },
    },
});

export const { login, register, logout } = authSlice.actions;

export default authSlice.reducer;