
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import "../components/style/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink =
      `mailto:support@refurbbharat.com` +
      `?subject=${encodeURIComponent(subject || "Website Contact Enquiry")}` +
      `&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;

    window.location.href = mailtoLink;
  };

  return (
    <main className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            <MessageCircle size={16} />
            WE'RE HERE TO HELP
          </span>

          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>

          <p>
            Have a question about our refurbished laptops, headsets,
            orders, or services? Our team is ready to help you.
          </p>

        </div>

        <div className="contact-hero-decoration">
          <div className="contact-circle contact-circle-one" />
          <div className="contact-circle contact-circle-two" />
          <div className="contact-decoration-card">
            <MessageCircle size={34} />
            <span>Customer Support</span>
            <strong>We're happy to help!</strong>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="contact-intro">
          <span className="contact-section-label">GET IN TOUCH WITH REFURBBHARAT</span>
          <h2>How can we help you?</h2>
          <p>
            Send us your question or reach us directly using the
            contact details below.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact Information */}
          <aside className="contact-info">
            <div className="contact-info-heading">
              <h3>Contact Information</h3>
              <p>Reach out to our team for any assistance.</p>
            </div>

            <a
              className="contact-info-item"
              href="mailto:refurbbharat@gmail.com"
            >
              <span className="contact-info-icon">
                <Mail size={21} />
              </span>
              <span>
                <small>Email Us</small>
                <strong>refurbbharat@gmail.com</strong>
              </span>
            </a>

            <a className="contact-info-item" href="tel:+917718881528">
              <span className="contact-info-icon">
                <Phone size={21} />
              </span>
              <span>
                <small>Call Us</small>
                <strong>+91 77188 81528</strong>
              </span>
            </a>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <MapPin size={21} />
              </span>
              <span>
                <small>Our Location</small>
                <strong>India</strong>
              </span>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Clock size={21} />
              </span>
              <span>
                <small>Business Hours</small>
                <strong>Monday – Saturday</strong>
                <small>Business hours to be confirmed</small>
              </span>
            </div>

            <div className="contact-info-note">
              <MessageCircle size={19} />
              <p>
                Need help with an order? Please include your order
                number in your message.
              </p>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="contact-form-card">
            <div className="contact-form-heading">
              <h3>Send us a message</h3>
              <p>Fill in the details and tell us how we can help.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
                <ArrowRight size={19} />
              </button>

              <p className="contact-form-disclaimer">
                * Required fields. Submitting opens your default email
                application with your message prepared.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="contact-bottom-cta">
        <div>
          <span>SHOP WITH CONFIDENCE</span>
          <h2>Giving electronics a second life.</h2>
          <p>
            Explore refurbished technology for your everyday needs.
          </p>
        </div>

        <Link to="/" className="contact-shop-btn">
          Explore Products <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
};

export default Contact;