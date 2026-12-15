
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
} | undefined

export type CardSize = 'sm' | 'md' | 'lg';

export type ProfileCardType = {
    email: string
    uuid: string
} & CardType

export type DiscoverCardType = {
    title?: string
    description?: string
} & CardType

export type CardType = {
    imageUrl?: string
    size: CardSize
    children?: React.ReactNode
    className?: string
}

export type UserDataManagerType = {
    userData: UserData,
    loading?: boolean
}
export type FetchState = {
    data: UserData;
    loading: boolean;
    token: string
    url: string
}