"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type UIContextType = {
  navActive: boolean
  setNavActive: (v: boolean) => void
}

const UIContext = createContext<UIContextType | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [navActive, setNavActive] = useState(true)
  return (
    <UIContext.Provider value={{ navActive, setNavActive }}>
      {children}
    </UIContext.Provider>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error("useUI must be used within UIProvider")
  return ctx
}
