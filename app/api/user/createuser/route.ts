import { EmailPassPayloadType, LoginResponse } from "@/src/types/common";
import { NextResponse } from "next/server";

export type CreateUserResponse = {
    validSessionCookie: string
    successfulLogin: boolean,
    userID: string
}

export async function POST(request: Request) {
    const payload: EmailPassPayloadType = await request.json();
    console.log("Request received:", payload);

    // Add 
    const email = payload.email
    const password = payload.password

    const userID = crypto.randomUUID()
    const validSessionCookie = crypto.randomUUID()


    let loginSuccess = false


    // Add user in db
    loginSuccess = true
    
    
    const responseData: LoginResponse = {
        validSessionCookie: validSessionCookie,
        successfulLogin: loginSuccess,
        userID: userID
    }

    // Send response. Spread responseData so you don't have to do response.responseData.validSessionCookie on the other side.
    return NextResponse.json(
        { ...responseData },
        { status: 200 }
    )
}