import './Contact.css';
export default function Contact() {
  return (
    <main className="main-content">
      <section className="section">
        <h1>Contact Us</h1>

        <p className="section-intro">
          Get in touch with <strong>CircuitoClaro Solutions Pvt. Ltd.</strong>.
          We’d love to hear from you regarding collaborations, workshops,
          training programs, or institutional partnerships.
        </p>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Reach Us</h3>

            <p>
              <strong>Company:</strong><br />
              CircuitoClaro Solutions Pvt. Ltd.
            </p>

            <p>
              <strong>Email:</strong><br />
              circuitoclarosolutionspvtltd@gmail.com
            </p>

            <p>
              <strong>Phone:</strong><br />
              +91  9699861781
            </p><br/>

            <h3>Developer Contact</h3>
            <p>
              <strong>Nikhil Rajesh Golait</strong><br />
              <strong>Phone:</strong><br />
              +91  7796747426 <br/>
            
            
              <strong>Email:</strong><br />
              nikhilgolait1@gmail.com
            </p>
            <p>
              <strong>Location:</strong><br />
              Amravati, Maharashtra, India
            </p>

            <p className="contact-note">
              We usually respond within 24–48 hours.
            </p>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send Us a Message</h3>

            <form>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label>Mobile Number</label>
                <input type="number" placeholder="Your Mobile Number" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Your Email" required />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input type="text" placeholder="Subject" />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Write your message..." rows="4" required />
              </div>

              <button type="submit" className="contact-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
