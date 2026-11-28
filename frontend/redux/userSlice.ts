import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

export interface UserState {
    userData: unknown
}

const initialState: UserState = {
    userData: null,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUserData: (state: UserState, action: PayloadAction<unknown>) => {
            state.userData = action.payload
        }
    }
})

export default userSlice
export const { setUserData } = userSlice.actions