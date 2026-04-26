import { Navigate } from "react-router"

import { ROUTE_PATH } from "@/constant/route-path"

const HomePage = () => {
  return <Navigate to={`/${ROUTE_PATH.CHAT}`} replace />
}

export default HomePage
