import axios from "axios";
import { error } from "console";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

const api = axios.create({
  baseURL: "https://news-blog-api.onrender.com/api/",
});

api.interceptors.request.use((config)=>{
    const token = getCookie('accessToken');
    if(token){
        config.headers.Authorization = `Bearer ${token}`

    }

    return config
},
(error)=>{
    return Promise.reject(error)
}
)

const forceLogout = () => {
  deleteCookie("accessToken");
  deleteCookie("refreshToken");
  deleteCookie("user");
  deleteCookie("role");
  if (typeof window !== undefined) {
    window.location.href = "/login";
  }
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    console.log("error comming in axios", error.response);
    console.log("error comming in axios-config", error.config);
    const originalReq = error.config;
    const status = error.status;
    if ((status === 401 || status === 403) && !originalReq._retry) {
      originalReq._retry = true;

      try {
        const refreshToken = getCookie("refreshToken");
        if (!refreshToken) {
          forceLogout();
          return Promise.reject(error);
        }
        const res = await axios.post(
          `https://news-blog-api.onrender.com/api/auth/refresh`,
        //   refreshToken
          {
            refreshToken: refreshToken,
          },
        );
        console.log("response for reefresh token", res);
        const newAccessToken = res?.data?.newAccessToken;
        setCookie("accessToken", newAccessToken);

        originalReq.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalReq);
      } catch (error) {
        // forceLogout();
        return Promise.reject(error);
      }
    }
  },
);

export default api;
