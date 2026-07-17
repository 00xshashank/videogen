'use client'

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import SigninTab from "./SignIn"
import SignupTab from "./SignUp"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function TabsDemo() {
  const tabs = [
    {
      "name": "login",
      "title": "Log In",
      "component": <SigninTab showSignupFn={showSignupTab} />
    },
    {
      "name": "signup",
      "title": "Sign Up",
      "component": <SignupTab showLoginTab={showLoginTab} />
    }
  ]

  const [ selectedTab, setSelectedTab ] = useState<string>("login")

  const searchParams = useSearchParams()

  useEffect(() => {
    const activeTab = searchParams.get("tab")
    if (!activeTab) return

    let valid = false

    tabs.forEach((tab) => {
      if (tab.name === activeTab) {
        valid = true
      }
    })

    if (valid) {
      setSelectedTab(activeTab)
    }
  }, [searchParams])

  function showLoginTab() {
    setSelectedTab("login")
  }

  function showSignupTab() {
    setSelectedTab("signup")
  }

  return (
    <div className="flex  items-center justify-center min-w-screen min-h-screen">
    <Tabs value={selectedTab} className="w-[400px] h-[300px]">
      <TabsList>
        {
          tabs.map((tab) => (
            <TabsTrigger key={tab.name} value={tab.name}>{tab.title}</TabsTrigger>
          ))
        }
      </TabsList>
      {
        tabs.map((tab) => (
          <TabsContent key={tab.name} value={tab.name}>
            {tab.component}
          </TabsContent>
        ))
      }
    </Tabs>
    </div>
  )
}
