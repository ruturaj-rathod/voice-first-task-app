import { createBrowserRouter, RouterProvider } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"
import AuthPage from "@/module/auth"
import ChatPage from "@/module/chat"
import DashboardPage from "@/module/dashboard"
import HomePage from "@/module/home"

import AuthGuard from "./auth-guard"

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthGuard>
        <HomePage />
      </AuthGuard>
    ),
  },
  {
    path: ROUTE_PATH.DASHBOARD,
    element: (
      <AuthGuard>
        <DashboardPage />
      </AuthGuard>
    ),
  },
  {
    path: ROUTE_PATH.CHAT,
    element: (
      <AuthGuard>
        <ChatPage />
      </AuthGuard>
    ),
  },
  {
    path: `${ROUTE_PATH.AUTH}/*`,
    Component: AuthPage,
  },
])

const AppRoutes = () => {
  return <RouterProvider router={router} />
}

export default AppRoutes
