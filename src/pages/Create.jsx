import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useCreateTodo } from "../hook/Usehook"



export default function Create() {
const [title, setTitle] = useState('')
const [detail, setDetail] = useState('')

const navigate = useNavigate()

const create = useCreateTodo()

const handleSubmit = (e) => {
  e.preventDefault()
  create.mutate(title, detail)
  navigate('/')
}

  return (
    <div>
      <div>
        <h1>New note</h1>
        <p>Fill in the required fields for this note.</p>
      </div>



<form action="" className="m-7 flex flex-col" onSubmit={handleSubmit}>
<h1>Note content</h1>
<p>Use a clear title and add the detail you want to keep.</p>



<label>title (หัวข้อ) *</label>
<input type="text" 
className="outline-none border rounded-lg px-3 py-1.5"
onChange={(e) => setTitle(e.target.value)}
value={title}
/>

<label htmlFor="">content (เนื้อหา) *</label>
<input type="text" 
className="outline-none border rounded-lg px-3 py-1.5 min-h-36"
onChange={(e) => setDetail(e.target.value)}
value={detail}
/>

<div className="flex justify-between mt-5">
<Link to="/"
className="border py-2 rounded-lg px-6"
>Back</Link>
<button className="border py-2 rounded-lg bg-green-900 px-4 disabled:opacity-50 text-white"
disabled={title.trim() === '' || detail.trim() === ''}
>Create note</button>
</div>




</form>

    </div>
  )
}
