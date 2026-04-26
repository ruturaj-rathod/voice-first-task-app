import React, { useEffect } from "react"
import { useNavigate } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"
import { useAuthStore } from "@/store/auth"

interface AuthGuardProps {
  children: React.ReactNode
}

const AuthGuard: React.FC<AuthGuardProps> = (props) => {
  const { children } = props
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)

  useEffect(() => {
    if (!token) {
      navigate(`/${ROUTE_PATH.AUTH}/${ROUTE_PATH.LOGIN}`)
    }
  }, [token, navigate])

  return <>{children}</>
}

export default AuthGuard
