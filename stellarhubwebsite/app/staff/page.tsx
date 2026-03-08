export default async function Staff(){

const res = await fetch(
"https://stellarhubwebsite.vercel.app/api/staff",
{cache:"no-store"}
)

const staff = await res.json()

return(

<div>

<h1>Staff List</h1>

{staff.map((s:any,i:number)=>(
<div key={i}>{s.username}</div>
))}

</div>

)

}