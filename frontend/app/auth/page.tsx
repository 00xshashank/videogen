import { signUpServerFn } from "@/lib/sign-up"

export default async function AuthPage() {
    async function s() {
        const response = await signUpServerFn({
            name: "podapatti",
            email: "ammmanam@email.com", 
            password: "11223344amanm"
        })

        console.log(`Token fetched: ${response.data?.token}`)
    }

    s()

    return (
        <>
            <div>Vanakkam</div>
        </>
    )
}