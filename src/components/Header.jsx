import { NavLink } from "react-router";


export default function Header() {
  return (
    <div>
   <div className="bg-blue-950 py-3 px-7">
<h1 className="text-green-200">Writing workspace</h1>
<h2 className="text-white text-4xl">Capture ideas. Keep the details close.</h2>
<p className="text-gray-600">A focused notes shelf for quick thoughts and longer references.</p>
   </div>

<div className="flex justify-between items-center">
    <div>
      <p className="text-green-900">Token CRUD example</p>
      <h1 className="text-4xl">Notes</h1>
      <p>Search, create, update, and delete notes.</p>
    </div>

<nav className="m-5 bg-green-700 p-4 rounded-lg hover:bg-green-400">
<NavLink to={"/create"}
>
 + Create Notes
</NavLink>
</nav>
    </div>

   </div>
  )
}
