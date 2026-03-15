import api from "@/lib/axios";
import { create } from "zustand";
import { getCookie, getCookies, setCookie, deleteCookie, hasCookie } from 'cookies-next';

type AuthStore = {
     loading:boolean;
    error:null | string;
    token:null | string;
    role:null | string ;
    user:null | any;
    registerUser:(data:any)=> Promise<any>;
    loginuser:(data:any)=> Promise<any>;
    logout:()=>void
}

export const useAuthstore = create<AuthStore>((set)=>
(
    {
    loading:false,
    error:null,
    token:getCookie('accessToken') as string ?? null,
    role:getCookie('role') as string ?? null,
    user:getCookie('user') ? JSON.parse(getCookie('user') as string): null,

    registerUser: async (data:any)=>{
        console.log(data);
        
    },

    loginuser:  async(data:any)=>{
        console.log("data frm login zusstand",data)
        set({loading:true})
    
        try {
            const response = await api.post('auth/login-with-refresh',data);
            console.log("zustand login response",response);
            set({loading:false,
                error:null , 
                token:response?.data?.accessToken, 
                role:response?.data?.user.role,
                user:response?.data?.user
                
            });
            
            setCookie('accessToken',response?.data?.accessToken,{
                maxAge:60*15
            })

            setCookie('refreshToken',response?.data?.refreshToken,{
                maxAge:60*60*24*7
            })

             setCookie('role',response?.data?.user?.role,{
                maxAge:60*60*24*7
            })

             setCookie('user',  JSON.stringify(response?.data?.user),{
                maxAge:60*60*24*7
            })

            return response;
            
        } catch (error:any) {
            set({
                loading:false,
                error:error?.response?.data?.message
            })
        }
    },

    logout: ()=>{

    }

})

)