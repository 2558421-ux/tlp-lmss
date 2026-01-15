import React from "react";
import "./Communication.css";
//import "./events.css";
import comm_ico from "../assets/img/group-people.png";
import eduLogo from '../assets/img/edu_logo.png';
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Footer from "../components/Footer";

function Communication() {
  return (
    <div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h2>We're Here to Help</h2>
            <p>Get in touch with us through any of the following methods.</p>
          </div>
          <div className="hero-image">
            <img src={comm_ico} alt="Contact Us " className="contact-image" />
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      {/* <section className="contact-form">
        <div className="form-container">
          <h2>Contact Us</h2>
          <p>If you have any questions, feel free to reach out using the form below.</p>
          <form id="contact-form" action="submit_contact.php" method="POST">
            <div className="horizontal">
              <div>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="Your Email" required />
              </div>
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section> */}

      {/* Social Media & Live Chat Section */}
      <section className="communication-methods">
        <h2>Connect with Us</h2>
        <div className="methods-container">
          <div className="method-item">
            <h3>Live Chat Support</h3>
            <p>Chat with our customer support team for immediate assistance.</p>
            <button id="live-chat">Start Live Chat</button>
          </div>
          <div className="method-item">
            <h3 style={{ fontSize: '2em', color: '#0ae315' }}>Follow Us on Social Media</h3>
            <ul className="social-links">
              <li><a href="https://x.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><FaTwitter /> X </a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#05b1fb' }}><FaFacebookF /> Facebook</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#ff00a2' }}><FaInstagram /> Instagram</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#05b1fb' }}><FaLinkedinIn /> LinkedIn</a></li>
            </ul>
          </div>
          <div className="method-item">
            <h3>Email Support</h3>
            <p style={{ textAlign: 'center' }}>Send us an email at <a href="mailto:support@example.com">support@example.com</a>.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faqq">
          <details className="faq">
            <summary className="faq-question">How can I reach customer support?</summary>
            <p className="faq-answer">You can either use the live chat option or <br /> send us a message through the contact form.</p>
          </details>
          <details className="faq">
            <summary className="faq-question">What is the response time for email inquiries?</summary>
            <p className="faq-answer">We typically respond to email inquiries within 24 to 48 hours.</p>
          </details>
          <details className="faq">
            <summary className="faq-question">Do you offer support for international customers?</summary>
            <p className="faq-answer">Yes, we offer support across different regions, <br /> including international customers.</p>
          </details>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="newsletter">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Stay updated with the latest news and events. Subscribe to our newsletter below.</p>
        <form id="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* App Download */}
      <section className="download">
        <div><p>Get our EDU Chat App from play store</p></div>
        <div className="secret">
          <button><a href="https://play.google.com/store/apps/details?id=com.eduapp.learners">Download</a></button>
          <img className="edulogo" src={eduLogo} alt="" />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Communication;
