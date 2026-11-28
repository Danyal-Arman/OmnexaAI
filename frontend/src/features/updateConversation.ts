import api from "../../utils/axios"

export const updateConversation = async(conversationId: string, content: string)=>{
    try {
        console.log("conversationId",conversationId)
        const {data} = await api.post(`/api/chat/conversation/${conversationId}`, {message: content})
        return data;
    } catch (error) {
        console.log(error)
        return null;
    }
}