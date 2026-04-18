import { BrowserRouter } from "react-router-dom"
import { useState } from "react"
import AppRoutes from "./routes"

export default function App() {
  const [, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  )

  const handleLogin = () => {
    localStorage.setItem("isAuthenticated", "true")
    setIsAuthenticated(true)
  }

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"

  return (
    <BrowserRouter>
      <AppRoutes isAuthenticated={isAuthenticated} setIsAuthenticated={handleLogin} />
    </BrowserRouter>
  )
}