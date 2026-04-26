import { NavLink, Outlet, useNavigate } from "react-router"

import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/auth"
import { ROUTE_PATH } from "@/constant/route-path"

const MainLayout = () => {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(ROUTE_PATH.AUTH)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                AI
              </div>
              <span className="hidden text-lg font-bold tracking-tight sm:inline-block">
                Task Assistant
              </span>
            </div>

            <nav className="flex items-center gap-4 text-sm font-medium">
              <NavLink
                to={ROUTE_PATH.DASHBOARD}
                className={({ isActive }) =>
                  `transition-colors hover:text-primary ${
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground"
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to={ROUTE_PATH.CHAT}
                className={({ isActive }) =>
                  `transition-colors hover:text-primary ${
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground"
                  }`
                }
              >
                Chat
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden max-w-37.5 truncate text-sm text-muted-foreground sm:inline-block">
              {user?.name || user?.email || "User"}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="relative w-full flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
