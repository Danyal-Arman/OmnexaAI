import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

export interface ConversationState {
    conversations: Record<string, string>[]
    selectedConversation: Record<string, string> | null
}

const initialState: ConversationState = {
    conversations: [],
    selectedConversation: null,
}

const conversationSlice = createSlice({
    name: 'conversation',
    initialState,
    reducers: {
        setConversations(state, action: PayloadAction<Record<string, string>[]>) {
            state.conversations = action.payload
        },
        addConversation(state, action: PayloadAction<Record<string, string>>) {
            state.conversations.unshift(action.payload)
        },
        setSelectedConversation(state, action: PayloadAction<Record<string, string> | null>) {
            state.selectedConversation = action.payload
        },
        setConvTitle(state, action: PayloadAction<Record<string, string> | null>) {
            if (!action.payload) return

            const { title, conversationId } = action.payload
            state.conversations = state.conversations.map((conv) =>
                conv._id === conversationId ? { ...conv, title } : conv,
            )
            if(state.selectedConversation?._id === conversationId){
                state.selectedConversation={...state.selectedConversation, title}
            }
        }
        
    },
})

export default conversationSlice
export const { setConversations, addConversation, setSelectedConversation, setConvTitle } = conversationSlice.actions