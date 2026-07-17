'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardFooter
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { createNewUser } from "@/lib/auth-actions"
import { useState } from "react"
import { toast } from "sonner"

type SignupProps = {
  showLoginTab: () => void
}

export default function SignupTab(props: SignupProps) {
  const [ name, setName ] = useState<string>("")
  const [ email, setEmail ] = useState<string>("")
  const [ password, setPassword ] = useState<string>("")

  async function handleSignUp() {
    const response = await createNewUser({
      name: name,
      email: email,
      password: password
    })

    console.log(`Response status: ${response.status}`)
    if (response.status === "failure") {
      toast.error("Error while signing up", {
        description: `${response.error}`
      })
      console.log(`Response code: ${response.error?.code}`)
      return
    }

    console.log(`User received: name: ${response.user?.name}, token: ${response.user?.token}, id: ${response.user?.token}`)
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sign Up for a new account</CardTitle>
        <CardAction>
          <Button variant="link" onClick={props.showLoginTab}><Label className="underline">Log In</Label></Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Label>Name</Label>
        <Input value={name} onChange={(e) => { setName(e.target.value )}} />
        <Label>Email</Label>
        <Input value={email} onChange={(e) => { setEmail(e.target.value )}} />
        <Label>Password</Label>
        <Input type="password" value={password} onChange={(e) => { setPassword(e.target.value )}} />
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full" onClick={handleSignUp}>
          Sign Up
        </Button>
      </CardFooter>
    </Card>
  )
}