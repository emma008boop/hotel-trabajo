export default function About() {
  return (
    <div className="w3-row w3-padding-64" id="about">
      <div className="w3-col m6 w3-padding-large">
        <h1>About</h1>
        <p className="w3-text-grey">
          The industry used Lorem Ipsum as the default model text, opening a
          lot of websites. The need or need Lorem ipsum, but the case is
          that sometimes we need.
        </p>
      </div>
      <div className="w3-col m6 w3-padding-large w3-hide-small">
        <img
          src="https://www.w3schools.com/w3images/chef.jpg"
          alt="About"
          style={{ width: "100%" }}
        />
      </div>
    </div>
  )
}