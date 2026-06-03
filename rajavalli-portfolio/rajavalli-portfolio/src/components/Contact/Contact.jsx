import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-viewport">
      <div className="contact-box-glass glass-panel">
        <h2 className="contact-title-header">Get In Touch</h2>
        
        <div className="contact-info-grid">
          <div className="contact-info-pill">
            <span className="info-label">Email Address</span>
            <span className="info-text">rajavallishanmugasundaram@gmail.com</span>
          </div>
          <div className="contact-info-pill">
            <span className="info-label">Phone Number</span>
            <span className="info-text">+91 8838685172</span>
          </div>
        </div>

        <form className="contact-actual-form" onSubmit={e => e.preventDefault()}>
          <div className="form-input-pair">
            <input type="text" placeholder="Your Full Name" required />
            <input type="email" placeholder="Your Email Address" required />
          </div>
          <textarea placeholder="Your Project Architecture Requirements..." rows="6" required></textarea>
          <button type="submit" className="form-submit-action">Dispatch Architecture Message</button>
        </form>

        <footer className="embedded-footer">
          <p>© {new Date().getFullYear()} Rajavalli Shanmugasundaram • Systems Engineering Blueprint</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;