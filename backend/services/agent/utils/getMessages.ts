import axios from "axios"

const getMessages = async (conversationId: string) => {
    const { data } = await axios.get(`${process.env.CHAT_SERVICE}/messages/${conversationId}`)

    if (!Array.isArray(data?.message)) {
        throw new Error("Chat service returned an invalid message history")
    }

    return data.message
}

export default getMessages