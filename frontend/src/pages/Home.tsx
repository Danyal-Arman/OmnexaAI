import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase";
import api from "../../utils/axios";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";
import Sidebar from "../components/Sidebar";
import ChatArea from "../components/ChatArea";
import Artifact from "../components/Artifact";

export const Home = () => {
const { userData } = useSelector((state: { user: { userData: unknown } }) => state.user)
const dispatch = useDispatch();

    
  const googleAuth = async () => {
    const data = await signInWithPopup(auth, googleProvider);
    const token = await data.user.getIdToken();
    await handleLogin(token);
  };

  const handleLogin = async (token: string) => {
    try {
      const { data } = await api.post("/api/auth/login", { token });
      dispatch(setUserData(data));
    } catch (error) {
      console.log("handlelogin error", error);
    }
  };
  return (
    <div className="flex h-screen overflow-hidden bg-[#0d0f14] text-white">
      <Sidebar/>
      <ChatArea/>
      <Artifact/>
    {!userData &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur">
        <div className="flex w-[340px] flex-col gap-5 rounded-2xl border border-white/[0.08] bg-[#13151c] p-7">
          <div className="flex flex-col gap-1">
            <h2 className="text-[17px] font-semibold tracking-tight text-slate-100">
              Welcome to OmnexaAI
            </h2>
            <p className="text-[13px] text-slate-500">
              Please login to continue using the app.
            </p>
          </div>
          <button
            className="w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-black/90 bg-white hover:bg-gray-200 transition-all duration-300 cursor-pointer focus-visible:outline focus-visible:outline-slate-400"
            onClick={googleAuth}
            type="button"
          >
            <FcGoogle size={25} />
            Continue with Google
          </button>
        </div>
      </div>}
    </div>
  );
};
