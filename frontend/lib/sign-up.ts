import { authClient } from "./auth-client"

type SignUpProps = {
    name: string,
    email: string,
    password: string
}

export async function signUpServerFn(props: SignUpProps) {
    const response = await authClient.signUp.email({
        name: props.name,
        email: props.email,
        password: props.password
    })

    return response
}