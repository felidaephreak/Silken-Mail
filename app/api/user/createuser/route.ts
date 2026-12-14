import { db } from "@/src/db";
import { userTable } from "@/src/db/schema";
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

    const email = payload.email
    const password = payload.password

    const responseData: LoginResponse = {
        userID: undefined,
        validSessionCookie: undefined,
        successfulLogin: false,
    }

    // No password or email
    if (!email || !password) {
        return NextResponse.json(
            {
                ...responseData
            },
            { status: 400 }
        );
    }

    // Otherwise create user
    const userID = crypto.randomUUID()
    const validSessionCookie = crypto.randomUUID()

    console.log('Email and password check passed and uuids created')

    try {
        // Insert the new user into the database
        const [newUser] = await db
            .insert(userTable)
            .values({
                email,
                password,
                userID,
                sessionCookie: validSessionCookie,
            })
            .returning();

        // Populate the response data on success
        responseData.userID = newUser.userID;
        responseData.validSessionCookie = validSessionCookie;
        responseData.successfulLogin = true;

        return NextResponse.json(
            { ...responseData },
            { status: 201 }
        );
    } catch (error) {
        console.error("Failed to create user:", error);

        // Return 400 if the database insert fails (e.g., duplicate email or constraint error)
        return NextResponse.json(
            { ...responseData }, // successfulLogin remains false
            { status: 400 }
        );
    }
}