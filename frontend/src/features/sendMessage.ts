import api from "../../utils/axios";

export const sendMessage = async(content: string, conversationId: string)=>{
    try {
        const {data} = await api.post("/api/agent/process", {prompt: content, conversationId})
        return data;
    } catch (error) {
        console.log(error)
        return null;
    }
}