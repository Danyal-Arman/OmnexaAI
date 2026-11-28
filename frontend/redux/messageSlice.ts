import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

export interface MessageState {
    messages: Record<string, unknown>[]
}

const initialState: MessageState = {
    messages: [],
}

const messageSlice = createSlice({
    name: "message",
    initialState,
    reducers: {
        setMessages(state, action: PayloadAction<MessageState["messages"]>) {
            state.messages = action.payload
        },
        addMessage(state, action: PayloadAction<Record<string, unknown>>) {
            state.messages.push(action.payload)
        }
    },
})

export default messageSlice
export const { setMessages, addMessage } = messageSlice.actions
