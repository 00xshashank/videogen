import { supabaseClient } from '#/supabase'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/signin')({
  component: RouteComponent,
})

function RouteComponent() {
    useEffect(() => {
        async function SignIn() {
            const { error } = await supabaseClient.auth.signInWithPassword({
                email: "shashank.krishnamani@gmail.com",
                password: "Vanakkamm@123"
            })

            console.log(`Error received: ${error?.message}`)
        }

        SignIn()
    }, [])

    return <div>Hello "/signin"!</div>
}
