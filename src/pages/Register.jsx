import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = { name, email, password }
    localStorage.setItem("user", JSON.stringify(user))
    localStorage.setItem("isAuthenticated", "true")
    navigate("/perfil")
  }

  return (
    <div className="w3-modal-content w3-card-4 w3-animate--opacity" style={{ maxWidth: "400px", margin: "100px auto" }}>
      <div className="w3-container w3-teal">
        <h3>Registrarse</h3>
      </div>
      <form className="w3-container" onSubmit={handleSubmit}>
        <label className="w3-label">Nombre</label>
        <input
          className="w3-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label className="w3-label">Email</label>
        <input
          className="w3-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className="w3-label">Contraseña</label>
        <input
          className="w3-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w3-btn w3-teal w3-margin-top w3-block" type="submit">
          Registrarse
        </button>
      </form>
    </div>
  )
}