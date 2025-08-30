import React from "react";
import "./style/Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>

      {/* Contact Info Section */}
      <div className="contact-info">
        <div className="info-box">
          <FaMapMarkerAlt className="icon" />
          <p>Amman, Jordan</p>
        </div>
        <div className="info-box">
          <FaPhoneAlt className="icon" />
          <p>+962 79 123 4567</p>
        </div>
        <div className="info-box">
          <FaEnvelope className="icon" />
          <p>info@example.com</p>
        </div>
      </div>

      {/* Contact Form Section */}
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input type="text" placeholder="Subject" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
