import api from "../../utils/axios";


export const getUser = async()=>{
    try {
        const {data} = await api.get("/api/auth/me")
        console.log(data)
        return data;
    } catch (error) {
        console.error(error)
        return null;
    }
}