import { PayloadType } from "@/pages/login";
import { NextResponse } from "next/server";

export type LoginResponse = {
    validSessionCookie: string
    successfulLogin: boolean,
    userID: string
}

export async function POST(request: Request) {
    const payload: PayloadType = await request.json();
    // Processes the request 
    console.log("Request received:", payload);

    // Start off with empty login attempt. Valid session cookie is used to allow the user to verify if they can reach that user's own pages (dashboard)
    // That cookie will be stored on the user's browser
    let loginSuccess = false
    let validSessionCookie = "cookies not implemented in the backend yet"
    let userID = ""

    // Check if the user is valid
    if (payload.email == "test" && payload.password == "123") {
        console.log("Passed login step")
        loginSuccess = true
        userID = "445"
        // Register new validSessionCookie in the db
    } else {
        loginSuccess = false
    }

    // Create response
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