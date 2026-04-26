import { createBrowserRouter, RouterProvider } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"
import AuthPage from "@/module/auth"
import ChatPage from "@/module/chat"
import DashboardPage from "@/module/dashboard"
import HomePage from "@/module/home"

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: ROUTE_PATH.DASHBOARD,
    Component: DashboardPage,
  },
  {
    path: ROUTE_PATH.CHAT,
    Component: ChatPage,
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
