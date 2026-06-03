



export default function Detaihomepage() {
  return (
   <div className="border ">
<div className="flex justify-between">
  <p>note</p>
<div className="space-x-5">
  <button className="border py-1.5 px-3 rounded-lg">Edit</button>
  <button className="border py-1.5 px-3 rounded-lg">Delete</button>
</div>
</div>


<div>
<p>{title}</p>
<p>{detail}</p>
</div>





</div>
  )
}
