import { useNavigate } from "react-router-dom"

export default function Perfil() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    navigate("/login")
  }

  return (
    <div className="w3-container" style={{ maxWidth: "600px", margin: "20px auto" }}>
      <div className="w3-card w3-padding">
        <h3>Mi Perfil</h3>
        <div className="w3-center">
          <div className="w3-circle w3-teal w3-xxlarge w3-margin">
            <i className="w3-xxlarge" style={{ padding: "20px" }}>👤</i>
          </div>
          <h4>Usuario</h4>
          <p>usuario@hotel.com</p>
          <button className="w3-btn w3-red" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  )
}