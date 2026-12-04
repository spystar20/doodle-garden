import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchUser, login } from "../api/api"
import { toast } from "sonner"
import {  useNavigate } from "react-router-dom"

export const useLogin = ()=>{
    const queryClient = useQueryClient()
    const navigate = useNavigate()
  return  useMutation({
      mutationFn:login,
      onSuccess  :()=>{
        queryClient.invalidateQueries({queryKey:['cart']})
 queryClient.invalidateQueries({ queryKey: ['userInfo'] })

        toast.success('Welcome Back')
        navigate('/')
      }
    })
}
export const useFetchUser = ()=>{
  return useQuery({
    queryKey:['userInfo'],
  queryFn:()=>fetchUser()
  })
}