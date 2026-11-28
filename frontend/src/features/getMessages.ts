import api from "../../utils/axios"

const getMessages = async (conversationId: string) => {
    try {
        const { data } = await api.get(`/api/chat/messages/${conversationId}`)
        return data.message
    } catch (error) {
        console.error(error)
        return []
    }
}

export default getMessages
