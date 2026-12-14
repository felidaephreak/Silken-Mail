import { db } from "@/src/db";
import { userTable } from "@/src/db/schema";
import { EmailPassPayloadType, LoginResponse } from "@/src/types/common";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
    const payload: EmailPassPayloadType = await request.json();
    // Processes the request 
    console.log("Request received:", payload);

    const responseData: LoginResponse = {
        userID: undefined,
        validSessionCookie: undefined,
        successfulLogin: false,
    }

    // Check if the user is valid
    if (payload.email && payload.password) {

        // Search for user
        const [existingUser] = await db
            .select()
            .from(userTable)
            .where(eq(userTable.email, payload.email))
            .limit(1);

        if (existingUser.password && existingUser.email) {
            responseData.successfulLogin = true
            responseData.validSessionCookie = existingUser.sessionCookie ?? undefined,
                responseData.userID = existingUser.userID
            // Send response. Spread responseData so you don't have to do response.responseData.validSessionCookie on the other side.
            return NextResponse.json(
                { ...responseData },
                { status: 200 }
            )
        } else {
            // Send response. Spread responseData so you don't have to do response.responseData.validSessionCookie on the other side.
            return NextResponse.json(
                { ...responseData },
                { status: 400 }
            )
        }
    }
}