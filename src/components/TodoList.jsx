import Usehook from "../hook/Usehook"
import TodoItem from "./TodoItem"

export default function TodoList() {
const {
data: users,
isLoading,
isError
} = Usehook()
if (isLoading) 
    return <p className="text-green-200">Loading...</p>

if(isError) return <p className="text-red-500">Error....</p>

if(users.length === 0) return <p>No Todos Found</p>

  return (
     <ul className="flex flex-col gap-2">
{users.map((t) => (
<TodoItem key={t.id} {...t}/>
))}
       </ul>
  )
}
