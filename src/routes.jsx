import { Routes, Route, Navigate } from "react-router-dom"
import Menu from "./Components/Menu"
import Banner from "./Components/Banner"
import Rooms from "./Components/Rooms"
import About from "./Components/About"
import Ours from "./Components/Ours"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Feed from "./pages/Feed"
import Perfil from "./pages/Perfil"

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function AppRoutes({ isAuthenticated, setIsAuthenticated }) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Menu isAuthenticated={isAuthenticated} />
            <Banner />
            <div className="w3-content" style={{ maxWidth: "1532px" }}>
              <Rooms />
              <About />
              <Ours />
              <Contact />
            </div>
            <Footer />
          </>
        }
      />
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/feed" replace /> : <Login onLogin={setIsAuthenticated} />
        }
      />
      <Route
        path="/register"
        element={
          isAuthenticated ? <Navigate to="/feed" replace /> : <Register />
        }
      />
      <Route
        path="/feed"
        element={
          <ProtectedRoute>
            <>
              <Menu isAuthenticated={isAuthenticated} />
              <div className="w3-content" style={{ maxWidth: "1532px" }}>
                <Feed />
              </div>
              <Footer />
            </>
          </ProtectedRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <>
              <Menu isAuthenticated={isAuthenticated} />
              <div className="w3-content" style={{ maxWidth: "1532px" }}>
                <Perfil />
              </div>
              <Footer />
            </>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}