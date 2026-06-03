import { api } from "./client"
// const userId = cb1398df-d94f-474b-923e-e58635cb2e73

export async function getTodo() {
    const {data} = await api.get(`/users/${userId}/notes`)
    console.log(data)
    return data
}

export async function createTodo(newTodo) {
      const {data} = await api.post('/users', newTodo)
    return data;
}