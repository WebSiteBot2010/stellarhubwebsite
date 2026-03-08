import { NextResponse } from "next/server"

let votes:any = {}

export async function POST(req:Request){

const {user} = await req.json()

const last = votes[user]

const now = Date.now()

if(last && now-last < 86400000){

return NextResponse.json({
error:"vote in 24h"
})

}

votes[user] = now

return NextResponse.json({
success:true
})

}