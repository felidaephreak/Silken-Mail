import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json();
    // Processes the request 
    console.log("Request recieved:", body);
return NextResponse.json(
    {recieved: body, status: 'It worked'},
    { status: 200}

)
}