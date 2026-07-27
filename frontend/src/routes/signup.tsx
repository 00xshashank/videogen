import { createFileRoute } from "@tanstack/react-router";

import { supabaseClient } from '@/supabase'
import { useEffect } from "react";

export const Route = createFileRoute("/signup")({
    component: SignupPage
})

function SignupPage() {
    useEffect(() => {
        async function SignUp() {
            const { data, error } = await supabaseClient.auth.signUp({
                email: 'shashank.krishnamani@gmail.com',
                password: "Vanakkamm@123"
            })

            console.log(`Token: ${data.user?.id}, expires: ${data.user?.created_at}`)
            console.log(`Error received: name: ${error?.name}, message: ${error?.message}`)
        }

        SignUp()
    }, [])

    return (
        <>
            Sign up
        </>
    )
}