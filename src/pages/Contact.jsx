
<section className="contact" id="contact"></section>

function Contact() {
  return (
    <section className="contact">
      <h1>Contact Us</h1>
      <p>Have a question or recommendation? We'd love to hear from you!</p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea
          rows="5"
          placeholder="Write your message..."
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;