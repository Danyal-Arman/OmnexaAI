import { LuPanelLeft, LuPanelRight, LuSquarePen, LuMessageCircle, LuMessagesSquare, LuCoins, LuLogOut } from 'react-icons/lu'
import { getConversation} from '../features/getConversations'
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { setConversations, setSelectedConversation } from '../../redux/conversationSlice'
import { logOut } from '../features/logOut'
import { setUserData } from '../../redux/userSlice'
const Sidebar = () => {
    const [imageError, setImageError] = useState(false)
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
    const dispatch = useDispatch()
    const { conversations, selectedConversation } = useSelector((state: {
      conversation: {
        conversations: Record<string, string>[]
        selectedConversation: Record<string, string> | null
      }
    }) => state.conversation)
    const { userData } = useSelector((state: {
      user: {
        userData: Record<string, unknown> | null
      }
    }) => state.user)

    const user = (
      userData?.user as Record<string, unknown> | undefined
    ) ?? (
      (userData?.data as Record<string, unknown> | undefined)?.user as Record<string, unknown> | undefined
    ) ?? userData
    const avatar = typeof user?.avatar === 'string' ? user.avatar : null
    useEffect(() => {
        const getConvo = async()=>{

            const conversation =await getConversation();
            console.log("conversation",conversation)
            dispatch(setConversations(conversation))
        }
        getConvo();
    }, [user?._id])

    if(sidebarCollapsed){
        return (
            <div className='hidden lg:flex flex-col items-center w-[56px] h-screen bg-[#0d0f14] border-r border-white/[0.06] py-4 gap-1 shrink-0'>
              <button
                type='button'
                title='Expand sidebar'
                aria-label='Expand sidebar'
                className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 border-none cursor-pointer mb-1'
                onClick={() => setSidebarCollapsed(false)}
              >
                <LuPanelRight />
              </button>
              <button
                type='button'
                title='New chat'
                aria-label='New chat'
                className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 border-none cursor-pointer'
                onClick={()=> dispatch(setSelectedConversation(null))}
              >
                <LuSquarePen />
              </button>
              <div className='group relative'>
                <button
                  type='button'
                  title='Recent conversations'
                  aria-label='Recent conversations'
                  className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 border-none cursor-pointer'
                >
                  <LuMessageCircle />
                </button>
                <div className='invisible absolute left-full top-0 z-50 flex h-[465px] max-h-[calc(100vh-2rem)] w-[270px] flex-col overflow-hidden border border-white/[0.06] bg-[#0d0f14] opacity-0 shadow-xl rounded-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'>
                  <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-500'>
                    Recents
                  </div>
                  <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                    {conversations.map((conv) => {
                      const isActive = selectedConversation?._id === conv._id
                      return (
                        <button
                          key={String(conv._id)}
                          type='button'
                          onClick={() => dispatch(setSelectedConversation(conv))}
                          className={`flex w-full min-w-0 items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-lg text-left transition-colors duration-150 ${isActive ? 'bg-red-400/10 border border-red-300/20' : 'bg-transparent border border-transparent hover:bg-red-300/[0.05]'}`}
                        >
                          <LuMessagesSquare size={15} className='shrink-0 text-slate-500' />
                          <span className='truncate text-[13px] text-slate-300'>
                            {String(conv.title || 'New Chat')}
                          </span>
                        </button>
                      )
                    })}
                    {conversations.length === 0 && (
                      <p className='px-5 pt-4 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                        No Recent Conversation
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className='flex-1' />
              <div className='mb-1 flex items-center justify-center'>
                {avatar && !imageError ? (
                <img
                  src={avatar}
                  alt='User avatar'
                  onError={() => setImageError(true)}
                  className='relative shrink-0 w-9 h-9 rounded-full object-cover'
                />
              ) : (
                <div className='relative flex shrink-0 w-9 h-9 items-center justify-center rounded-full bg-white/[0.08] text-sm text-slate-200'>
                  {String(user?.name ?? 'User').charAt(0).toUpperCase()}
                </div>
              )}
              </div>
            </div>
        )
    }
    
  return (
    <div className='fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.06]'>
      <div className='flex flex-col h-full'>
        <div className='flex items-center justify-center gap-2.5 px-4 py-4 border-b border-white/[0.06]'>
          <button
            type='button'
            title='Collapse sidebar'
            aria-label='Collapse sidebar'
            onClick={() => setSidebarCollapsed(true)}
            className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
          >
            <LuPanelLeft />
          </button>
          <span className='bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>
            OmnexaAI
          </span>
          <span className='text-[10px] font-medium text-orange-400  border border-red-500/20 px-2 py-0.5 rounded-full tracking-wide'>
            free
          </span>
        </div>
        <button onClick={()=> dispatch(setSelectedConversation(null))} className='mx-3 mt-3 flex items-center gap-2 rounded-lg  bg-white/[0.06] px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-white/[0.1]'>
          <LuSquarePen />
          New chat
        </button>
        {conversations?.length == 0 ? <div className='h-full text-center px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
           No Recent Conversation
        </div>
        :
        (
            <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-500'>
                Recents 
            </div>
        )}

        <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
          {conversations.map((conv) => {
            const isActive = selectedConversation?._id === conv._id
            return (
              <div
                key={String(conv._id)}
                onClick={() => dispatch(setSelectedConversation(conv))}
                className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-lg transition-colors duration-150 ${isActive ? 'bg-red-400/10 border border-red-300/20' : 'bg-transparent border border-transparent hover:bg-red-300/[0.05]'}`}
              >
                <LuMessagesSquare size={15} className='text-slate-500' />
                <span className='truncate text-[13px] text-slate-300'>
                  {String(conv.title || 'New Chat')}
                </span>
              </div>
            )
          })}
        </div>
        <div className='mx-2.5 h-px border-t border-white/[0.06]' />
        <div className='px-1 py-1'>
          {userData ? (
            <div className='flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors duration-150'>
              {avatar && !imageError ? (
                <img
                  src={avatar}
                  alt='User avatar'
                  onError={() => setImageError(true)}
                  className='relative shrink-0 w-9 h-9 rounded-full object-cover'
                />
              ) : (
                <div className='relative flex shrink-0 w-9 h-9 items-center justify-center rounded-full bg-white/[0.08] text-sm text-slate-200'>
                  {String(user?.name ?? 'User').charAt(0).toUpperCase()}
                </div>
              )}
              <div className='flex-1 min-w-0'>
                <p className='text-[14px] font-semibold text-slate-100 truncate'>{String(user?.name || 'User')}</p>
                <p className='text-[11px] text-slate-600 mt-px'>{"Free plan"}</p>
              </div>
              <div className='flex gap-1'>
                <button
                  type='button'
                  aria-label='Credits'
                  className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-yellow-600 cursor-pointer hover:bg-white/[0.08] hover:text-yellow-400 transition-all duration-150'
                >
                  <LuCoins size={16} />
                </button>
                <button
                  onClick={()=>{
                    logOut();
                    dispatch(setUserData(null))
                  }}
                  type='button'
                  aria-label='Log out'
                  className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'
                >
                  <LuLogOut size={16} />
                </button>
              </div>
            </div>
            
          ) : (
            <button className='w-full rounded-lg bg-white/[0.08] px-3 py-2.5 text-sm text-slate-200 transition-colors hover:bg-white/[0.12]'>
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
