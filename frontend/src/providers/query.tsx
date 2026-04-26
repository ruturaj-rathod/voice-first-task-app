import React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient()

interface TanstackQueryProviderProps {
  children: React.ReactNode
}

const TanstackQueryProvider: React.FC<TanstackQueryProviderProps> = (props) => {
  const { children } = props

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

export default TanstackQueryProvider
