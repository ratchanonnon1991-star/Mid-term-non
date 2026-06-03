import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTodo, getTodo } from "../api/page";



export default function Usehook() {
  return useQuery({
queryKey: ['/users'],
queryFn: getTodo,

  })
}


export function useCreateTodo() {
    const queryClient = useQueryClient()
 return  useMutation({ 
    mutationFn: createTodo,
onSuccess: () => queryClient.invalidateQueries({queryKey: ['user']}) 
})}