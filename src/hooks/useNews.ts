import api from "@/lib/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { use } from "react";

export const useAdminnews = (params)=>{
    return useQuery({
        queryKey:['admin-news',params],
        queryFn: async()=>{
            try {
                const res = await api.get('admin/news',{params})
                return res.data
            } catch (error) {
                console.log(error);
                
            }
        }
    })
}


export const useAddnews = ()=>{
    return useMutation({
        
        mutationFn: async(data:any)=>{
            const formData = new FormData();
        formData.append("title", data.title);
        formData.append("content", data.content);
        formData.append("category", data.category);
        if (data.image && data.image.length > 0) {
        formData.append("image", data.image[0]);
        }
            const response = await api.post('/news',formData,{
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            })  
            return response.data
        }
    })   
}


export const useStatuschange = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async(id)=>{
            const response = await api.patch(`/admin/news/${id}/publish`)
            return response.data
        },
        onSuccess:(res)=>{
            console.log("response from status change", res);
        }

    })
}

