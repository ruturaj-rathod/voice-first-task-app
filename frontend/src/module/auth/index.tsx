import { useEffect } from "react"
import { Routes, Route, Navigate, useNavigate } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"
import { useAuthStore } from "@/store/auth"

import LoginPage from "./login"
import SignupPage from "./signup"

const AuthPage = () => {
  const navigate = useNavigate()
  const { token } = useAuthStore()

  useEffect(() => {
    if (token) {
      navigate(`/${ROUTE_PATH.DASHBOARD}`)
    }
  }, [token, navigate])

  return (
    <Routes>
      <Route index element={<Navigate to={ROUTE_PATH.LOGIN} replace />} />
      <Route path={ROUTE_PATH.LOGIN} element={<LoginPage />} />
      <Route path={ROUTE_PATH.REGISTER} element={<SignupPage />} />
      <Route path={"*"} element={<Navigate to={ROUTE_PATH.LOGIN} replace />} />
    </Routes>
  )
}

export default AuthPage
