import { Link } from "react-router-dom"

export default function Menu({ isAuthenticated }) {
  return (
    <div className="w3-bar w3-white w3-large">
      <Link to="/" className="w3-bar-item w3-button w3-red w3-mobile">
        <i className="fa fa-bed w3-margin-right"></i>Logo
      </Link>
      <Link to="/#rooms" className="w3-bar-item w3-button w3-mobile">Rooms</Link>
      <Link to="/#about" className="w3-bar-item w3-button w3-mobile">About</Link>
      <Link to="/#contact" className="w3-bar-item w3-button w3-mobile">Contact</Link>
      {isAuthenticated ? (
        <>
          <Link to="/feed" className="w3-bar-item w3-button w3-mobile">Feed</Link>
          <Link to="/perfil" className="w3-bar-item w3-button w3-mobile">Perfil</Link>
        </>
      ) : (
        <>
          <Link to="/login" className="w3-bar-item w3-button w3-mobile">Login</Link>
          <Link to="/register" className="w3-bar-item w3-button w3-mobile">Register</Link>
        </>
      )}
      <Link to="/#contact" className="w3-bar-item w3-button w3-right w3-light-grey w3-mobile">Book Now</Link>
    </div>
  )
}