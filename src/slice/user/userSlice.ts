import {createSlice, type PayloadAction} from "@reduxjs/toolkit"

interface UserState {
    username : string,
    age : number,
}

const initialState : UserState = {
    username : "",
    age : 0,
}

const userSlice = createSlice({
    name : "user",
    initialState,
    reducers : {
        setUser : (state, action : PayloadAction<UserState>) => {
            state.username = action.payload.username;
            state.age = action.payload.age;
        },
        clearUser : (state) => {
            state.username = "",
            state.age = 0
        }
    }
})

export const {setUser, clearUser} = userSlice.actions;
export default userSlice.reducer;