
// For Login and Create user pages.
export type EmailPassPayloadType = {
    email?: string,
    password?: string
}

export type LoginResponse = {
    userID?: string
    validSessionCookie?: string
    successfulLogin: boolean,
}

export type UserData = {
    userID?: string
    email?: string
}