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
import { logUserIn } from "@/lib/auth-actions"
import { toast } from "sonner"
import { useState } from "react"

type SigninProps = {
  showSignupFn: () => void
} 

export default function SigninTab(props: SigninProps) {
  const [ email, setEmail ] = useState<string>("")
  const [ password, setPassword ] = useState<string>("")

  async function handleSignUp() {
    const response = await logUserIn({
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
        <CardTitle>Login to your account</CardTitle>
        <CardAction>
          <Button variant="link" onClick={props.showSignupFn}><Label className="underline">Sign Up</Label></Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Label>Email</Label>
        <Input value={email} onChange={(e) => { setEmail(e.target.value) }} />
        <Label>Password</Label>
        <Input type="password" value={password} onChange={(e) => { setPassword(e.target.value) }} />
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" onClick={handleSignUp} className="w-full">
          Login
        </Button>
      </CardFooter>
    </Card>
  )
}