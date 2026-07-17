export type User = {
    id?: string,
    token?: string | null,
    name?: string,
    email?: string,
    createdAt?: Date
}

export type Error = {
    code?: string,
    message?: string
}

export type AuthResponse = {
    status: "success" | "failure",
    user?: User,
    error?: Error
}