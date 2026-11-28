import Navbar from './chat/Navbar'
import MessageList from './chat/MessageList'
import ChatInput from './chat/ChatInput'
import { useDispatch, useSelector } from 'react-redux'
import getMessages from '../features/getMessages'
import { setMessages } from '../../redux/messageSlice'
import { useEffect } from "react"

const ChatArea = () => {
  const {selectedConversation} = useSelector((state: { conversation: { selectedConversation: { _id: string; title: string } | null } }) => state.conversation)
    const dispatch = useDispatch();
    useEffect(()=>{
        const getMsg = async()=>{
            if(selectedConversation){
                if(selectedConversation.title === "New Chat") return
                const data = await getMessages(selectedConversation?._id)
                dispatch(setMessages(data))
            }
        }
        getMsg()
    },[selectedConversation?._id])
  return (
    <div className='flex-1 flex flex-col'>
      <Navbar/>
      <MessageList/>
      <ChatInput/>
    </div>
  )
}

export default ChatArea
