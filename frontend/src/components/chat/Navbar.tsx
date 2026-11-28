import { LuMessagesSquare } from 'react-icons/lu'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const selectedConversation = useSelector((state: {
    conversation: {
      selectedConversation: Record<string, string> | null
    }
  }) => state.conversation.selectedConversation)
  const messages = useSelector((state: {
    message: {
      messages: Record<string, unknown>[]
    }
  }) => state.message.messages)

  if (!selectedConversation) return null

  return (
    <div className='h-14 flex items-center gap-2.5 px-5 border-b border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex items-center justify-center w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20'>
        <LuMessagesSquare size={13} className='text-orange-400' />
      </div>
      <div className='text-[14px] font-semibold text-slate-100 tracking-tight'>
        {selectedConversation.title || 'New Chat'}
      </div>
      <div className='text-[10px] font-medium text-orange-400 bg-red-500/[0.06] border border-white/[0.06] px-2 py-0.5 rounded-full'>
        {messages.length} Messages
      </div>
    </div>
  )
}

export default Navbar
