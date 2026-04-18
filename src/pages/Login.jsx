import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const storedUser = JSON.parse(localStorage.getItem("user"))

    if (!storedUser) {
      setError("No hay usuario registrado. Regístrate primero.")
      return
    }

    if (email === storedUser.email && password === storedUser.password) {
      onLogin()
      navigate("/feed")
    } else {
      setError("Email o contraseña incorrectos.")
    }
  }

  return (
    <div className="w3-modal-content w3-card-4 w3-animate--opacity" style={{ maxWidth: "400px", margin: "100px auto" }}>
      <div className="w3-container w3-teal">
        <h3>Iniciar Sesión</h3>
      </div>
      <form className="w3-container" onSubmit={handleSubmit}>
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
        {error && <p className="w3-text-red">{error}</p>}
        <button className="w3-btn w3-teal w3-margin-top w3-block" type="submit">
          Entrar
        </button>
      </form>
    </div>
  )
}