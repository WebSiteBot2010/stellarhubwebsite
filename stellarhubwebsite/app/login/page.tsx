"use client"

export default function Login(){

const login = () => {

const client = "DISCORD_CLIENT_ID"

const redirect =
"https://stellarhubwebsite.vercel.app/api/auth"

window.location.href =
`https://discord.com/api/oauth2/authorize?client_id=${client}&redirect_uri=${redirect}&response_type=code&scope=identify%20guilds`

}

return(

<div style={{textAlign:"center",marginTop:100}}>

<h1>Login</h1>

<button onClick={login}>
Login with Discord
</button>

</div>

)

}