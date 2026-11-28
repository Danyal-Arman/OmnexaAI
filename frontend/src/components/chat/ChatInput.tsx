import { useState, type FormEvent, type KeyboardEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LuArrowUp, LuMic, LuPaperclip } from "react-icons/lu";
import { addMessage } from "../../../redux/messageSlice";
import { sendMessage } from "../../features/sendMessage";
import { createConversation } from "../../features/createConversation";
import {
  addConversation,
  setConvTitle,
  setSelectedConversation,
} from "../../../redux/conversationSlice";
import { updateConversation } from "../../features/updateConversation";

const ChatInput = () => {
  const [prompt, setPrompt] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const selectedConversation = useSelector(
    (state: {
      conversation: {
        selectedConversation: Record<string, string> | null;
      };
    }) => state.conversation.selectedConversation,
  );

  const handleSend = async () => {
    const content = prompt.trim();
    console.log(content);
    let conversationId = selectedConversation?._id;

    if (!content || sending) return;
    if (!conversationId) {
      const newConvo = await createConversation();
      dispatch(setSelectedConversation(newConvo));
      dispatch(addConversation(newConvo));
      conversationId = newConvo?._id;
    }

    if (!conversationId) {
      setError("Unable to create conversation.");
      return;
    }

    const updatedConvo = await updateConversation(conversationId, content);
    dispatch(setConvTitle({ conversationId, title: updatedConvo?.title }));
    setSending(true);
    setError("");
    dispatch(addMessage({ role: "user", content }));
    const data = await sendMessage(content, conversationId);
    dispatch(addMessage({ role: "assistant", content: data }));
    setPrompt("");
    setSending(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleSend();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]"
    >
      <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Anything..."
          aria-label="Ask anything"
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={3}
          disabled={sending}
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Attach a file"
              title="Attachments are not available yet"
              disabled
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-white/[0.05] hover:text-slate-300 transition-colors disabled:opacity-50"
            >
              <LuPaperclip size={17} />
            </button>
            <button
              type="button"
              aria-label="Voice input"
              title="Voice input is not available yet"
              disabled
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-white/[0.05] hover:text-slate-300 transition-colors disabled:opacity-50"
            >
              <LuMic size={17} />
            </button>
          </div>
          <button
            type="submit"
            aria-label="Send message"
            disabled={!prompt.trim() || !selectedConversation || sending}
            className={`flex items-center justify-center w-8 h-8 rounded-lg ${!prompt.trim() ? "bg-orange-400 text-white transition-colors hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-40" : "bg-orange-500 cursor-pointer"}`}
          >
            <LuArrowUp size={18} />
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-2 px-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </form>
  );
};

export default ChatInput;
