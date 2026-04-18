export default function Rooms() {
  return (
    <div className="w3-row w3-padding-64" id="rooms">
      <div className="w3-col m6 w3-padding-large w3-hide-small">
        <img
          src="https://www.w3schools.com/w3images/room2.jpg"
          alt="Room"
          style={{ width: "100%" }}
        />
      </div>
      <div className="w3-col m6 w3-padding-large">
        <h1>We are here</h1>
        <h4>Traditional rooms</h4>
        <p className="w3-text-grey">
          Accommodation at: The service is included in our double room
        </p>
        <div className="w3-row w3-padding-16">
          <div className="w3-quarter">
            <img src="https://www.w3schools.com/w3images/room_single.jpg" alt="Single" style={{ width: "100%" }} />
          </div>
          <div className="w3-quarter">
            <img src="https://www.w3schools.com/w3images/room_double.jpg" alt="Double" style={{ width: "100%" }} />
          </div>
          <div className="w3-quarter">
            <img src="https://www.w3schools.com/w3images/room_deluxe.jpg" alt="Deluxe" style={{ width: "100%" }} />
          </div>
          <div className="w3-quarter">
            <img src="https://www.w3schools.com/w3images/room_suite.jpg" alt="Suite" style={{ width: "100%" }} />
          </div>
        </div>
      </div>
    </div>
  )
}