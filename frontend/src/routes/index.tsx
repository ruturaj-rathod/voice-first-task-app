import { createBrowserRouter, RouterProvider } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"
import AuthPage from "@/module/auth"
import ChatPage from "@/module/chat"
import DashboardPage from "@/module/dashboard"
import HomePage from "@/module/home"
import MainLayout from "@/layout"

import AuthGuard from "./auth-guard"

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthGuard>
        <MainLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTE_PATH.DASHBOARD,
        element: <DashboardPage />,
      },
      {
        path: ROUTE_PATH.CHAT,
        element: <ChatPage />,
      },
    ],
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
