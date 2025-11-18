"use client"
import { useEffect } from "react"
import { type ReactNode } from "react"
import { useUI } from "lib/ui"

export default function NavTrigger({ children }: { children: ReactNode }) {
  const { setNavActive } = useUI()

  useEffect(() => {
    setNavActive(false)
  }, [setNavActive])

  return <div onClick={() => setNavActive(true)} style={{display: "contents"}}>{children}</div>
}