import React from 'react';
//import "./style.css";
import "./TermsPolicy.css";
import Footer from '../components/Footer';

const TermsOfService = () => {
  return (
    <div className='privacy'>
      <header>
        <h1>Terms of Service</h1>
      </header>

        <section className="terms-section">
          <h2>Introduction</h2>
          <p>These terms of service govern your use of our website and services. By accessing or using our website, you agree to be bound by these terms.</p>
        </section>

        <section className="terms-section">
          <h2>Eligibility</h2>
          <p>You must be at least 13 years old to use this website. By using the site, you represent that you meet this age requirement.</p>
        </section>

        <section className="terms-section">
          <h2>User Accounts</h2>
          <p>To access certain features of our website, you may need to create an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.</p>
        </section>

        <section className="terms-section">
          <h2>Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, and software, is the property of our website or its content suppliers and is protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
        </section>

        <section className="terms-section">
          <h2>Prohibited Activities</h2>
          <p>You agree not to engage in any of the following prohibited activities:</p>
          <ul>
            <li>Using the site for any unlawful purpose.</li>
            <li>Interfering with or disrupting the security or integrity of the website.</li>
            <li>Transmitting any malicious code or harmful materials.</li>
            <li>Attempting to gain unauthorized access to any part of the website.</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the website.</p>
        </section>

        <section className="terms-section">
          <h2>Indemnification</h2>
          <p>You agree to indemnify and hold us harmless from any claims, losses, damages, liabilities, costs, or expenses (including attorneys' fees) arising from your use of the website or violation of these terms.</p>
        </section>

        <section className="terms-section">
          <h2>Changes to Terms</h2>
          <p>We may update these terms from time to time. We will notify you of any significant changes by posting the new terms on this page and updating the effective date at the top.</p>
        </section>

        <section className="terms-section">
          <h2>Governing Law</h2>
          <p>These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which we operate, without regard to its conflict of law principles.</p>
        </section>

        <section className="terms-section">
          <h2>Contact Us</h2>
          <p>If you have any questions about these terms, please contact us:</p>
          <p>Email: admin@tlpapp.org.za</p>
          <p>Phone:  065-636-4649</p>
        </section>
        <Footer />
    </div>
  );
};

export default TermsOfService;
