export default function Contact() {
  return (
    <div className="w3-container w3-padding-64" id="contact">
      <h1>Contact</h1>
      <p>Do you have a question? Send us a message.</p>
      <form>
        <input
          className="w3-input w3-border"
          type="text"
          placeholder="Name"
          required
          name="Name"
        />
        <input
          className="w3-input w3-border w3-section"
          type="text"
          placeholder="Email"
          required
          name="Email"
        />
        <input
          className="w3-input w3-border w3-section"
          type="text"
          placeholder="Subject"
          required
          name="Subject"
        />
        <input
          className="w3-input w3-border w3-section"
          type="text"
          placeholder="Message"
          required
          name="Message"
        />
        <button className="w3-btn w3-black w3-section" type="submit">
          SEND MESSAGE
        </button>
      </form>
    </div>
  )
}