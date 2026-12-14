
// For Login and Create user pages.
export type EmailPassPayloadType = {
    email?: string,
    password?: string
}

export type LoginResponse = {
    validSessionCookie: string
    successfulLogin: boolean,
    userID: string
}