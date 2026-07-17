import { authClient } from "./auth-client"
import type { AuthResponse } from "./types"

type NewUserProps = {
    name: string,
    email: string,
    password: string
}

type LogInProps = {
    email: string,
    password: string
}

export async function createNewUser(props: NewUserProps): Promise<AuthResponse> {
    const response = await authClient.signUp.email({
        name: props.name,
        email: props.email,
        password: props.password
    })

    const result: AuthResponse = {
        status: "success"
    }

    if (response.error) {
        result.status = 'failure'
        result.error = {
            code: response.error.code ?? "unknown",
            message: response.error.message ?? "unknown"
        }
    } else {
        result.user = {
            id: response.data?.user.id,
            token: response.data?.token,
            name: response.data?.user.name,
            email: response.data?.user.email,
            createdAt: response.data?.user.createdAt
        }
    }

    return result
}

export async function logUserIn(props: LogInProps): Promise<AuthResponse> {
    const response = await authClient.signIn.email({
        email: props.email,
        password: props.password
    })

    const result: AuthResponse = {
        status: "success"
    }

    if (response.error) {
        result.status = "failure"
        result.error = {
            code: response.error.code ?? "unknown",
            message: response.error.message ?? "unknown"
        }

        return result
    } else {
        result.user = {
            id: response.data?.user.id,
            token: response.data?.token,
            name: response.data?.user.name,
            email: response.data?.user.email,
            createdAt: response.data?.user.createdAt
        }
    }

    return result
}