import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";
import "../styles/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact">

        <div className="contact-heading">
          <br></br>
          <p>CONTACT</p>
          <h1>Let's Talk</h1>
        </div>

        <GlassCard className="contact-card">

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <textarea
              rows="6"
              placeholder="Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </GlassCard>

      </section>

      <Footer />
    </>
  );
}

export default Contact;