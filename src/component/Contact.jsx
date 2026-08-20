function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    alert("Message submitted!");
  }

  return (
  <>
    <section id="contact" className="contact-section">

      <h2>Get in Touch</h2>

      <form id="cont-form" onSubmit={handleSubmit}>

        <div className="form-grp">
          <label htmlFor="name" className="label">
            Name
          </label>

          <input
            id="name"
            type="text"
            required
          />
        </div>


        <div className="form-grp">
          <label htmlFor="email" className="label">
            Email
          </label>

          <input
            id="email"
            type="email"
            required
          />
        </div>


        <div className="form-grp">
          <label htmlFor="message" className="label">
            Message
          </label>

          <textarea
            name="message"
            id="message"
            required
            rows="5"
          ></textarea>
        </div>


        <button type="submit" className="sub">
          SEND MESSAGE
        </button>

      </form>

    </section>
</>
  );
}

export default Contact;