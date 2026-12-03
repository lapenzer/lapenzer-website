import { NextResponse } from "next/server";
export async function POST(){return NextResponse.json({error:"Investor terminal access has been retired. See /terminal for the planned customer product."},{status:410,headers:{"Cache-Control":"no-store"}});}
