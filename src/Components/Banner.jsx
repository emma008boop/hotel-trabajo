export default function Banner() {
  return (
    <div className="w3-display-container w3-responsive">
      <img
        src="https://www.w3schools.com/w3images/hotel.jpg"
        alt="Hotel"
        style={{ width: "100%", height: "400px", objectFit: "cover" }}
      />
      <div className="w3-display-topleft w3-container w3-text-white w3-padding-32 w3-hide-small">
        <h1 className="w3-jumbo w3-text-white w3-wide">
          Family Resort
        </h1>
        <p>
          <button className="w3-btn w3-dark-grey w3-hover-light-grey">
            Learn More
          </button>
        </p>
      </div>
    </div>
  )
}