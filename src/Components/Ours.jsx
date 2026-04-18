export default function Ours() {
  return (
    <div className="w3-row w3-padding-64" id="ours">
      <div className="w3-col l6 w3-padding-large">
        <h1>Our Services</h1>
        <h4>Breakfast, lunch and dinner</h4>
        <p className="w3-text-grey">Daily menu included in the room</p>
        <br />
        <h4>Room service</h4>
        <p className="w3-text-grey">Available 24 hours a day</p>
        <br />
        <h4>Spa & Wellness</h4>
        <p className="w3-text-grey">Massages and treatments</p>
      </div>
      <div className="w3-col l6 w3-padding-large">
        <img
          src="https://www.w3schools.com/w3images/services.jpg"
          alt="Services"
          style={{ width: "100%" }}
        />
      </div>
    </div>
  )
}