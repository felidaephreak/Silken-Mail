import { db } from "@/src/db";
import { userTable } from "@/src/db/schema";
import { UserData } from "@/src/types/common";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const authHeader = request.headers.get('authorization');

    // No token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Extract the token after "Bearer "
    const token = authHeader.split(' ')[1];

    // Search for user
    const [existingUser] = await db
        .select()
        .from(userTable)
        .where(eq(userTable.sessionCookie, token))
        .limit(1);

    const responseData: UserData = {
        userID: existingUser.userID,
        email: existingUser.email
    }

    return NextResponse.json({ ...responseData }, { status: 200 });

}