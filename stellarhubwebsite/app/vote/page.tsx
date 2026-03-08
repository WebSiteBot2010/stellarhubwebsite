"use client"

export default function Vote(){

const vote = async ()=>{

await fetch("/api/vote",{
method:"POST",
body:JSON.stringify({
user:"discordID"
})
})

alert("Vote registrato")

}

return(

<div style={{textAlign:"center",marginTop:100}}>

<h1>Vote StellarHub</h1>

<button onClick={vote}>
Vote
</button>

</div>

)

}