import React from "react"
import TanstackQueryProvider from "./query"

interface AppProvidersProps {
  children: React.ReactNode
}

const AppProviders: React.FC<AppProvidersProps> = (props) => {
  const { children } = props

  return <TanstackQueryProvider>{children}</TanstackQueryProvider>
}

export default AppProviders
