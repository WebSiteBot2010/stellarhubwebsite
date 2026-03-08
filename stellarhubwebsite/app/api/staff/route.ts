import { NextResponse } from "next/server"

export async function GET(){

return NextResponse.json([

{username:"mrnicolas1_"},
{username:"ModeratorExample"},
{username:"AdminExample"}

])

}