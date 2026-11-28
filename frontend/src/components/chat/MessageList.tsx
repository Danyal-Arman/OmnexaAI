import { useSelector } from 'react-redux'
import MessageBubble from './MessageBubble'

const MessageList = () => {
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

  const suggestions = ['Write a Netflix clone', 'Explain Redis', 'Build a dashboard']

  return (
    <div className='flex-1 overflow-y-auto px-6 py-6 space-y-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
      {messages.length === 0 || !selectedConversation ? (
        <div className='h-full flex flex-col items-center justify-center gap-4 text-center'>
          <div className='flex flex-col gap-1.5'>
            <h1 className='text-[20px] font-semibold text-slate-200 tracking-tight'>OmnexaAI</h1>
            <p className='text-[15px] font-medium text-slate-400 tracking-tight'>How can I help you?</p>
            <p className='text-[13px] text-slate-600 max-w-[260px] leading-relaxed'>
              Ask me anything — code, ideas, explanations, or what's on your mind.
            </p>
          </div>
          <div className='flex flex-wrap justify-center gap-2 mt-1'>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type='button'
                className='text-[12px] text-slate-400 bg-white/[0.04] border border-white/[0.06] px-3 py-1.5 rounded-lg hover:bg-white/[0.08] hover:text-slate-200 transition-colors cursor-pointer'
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className='mx-auto flex w-full flex-col gap-5'>
          {messages.map((message, index) => {
            return (
              <MessageBubble
                key={String(message._id ?? index)}
                role={String(message.role ?? '')}
                content={String(message.content ?? '')}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MessageList
