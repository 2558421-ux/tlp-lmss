import React from 'react';
import "./TermsPolicy.css";
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className='privacy'>
            <section className="privacy-section">
                <h2>Introduction</h2>
                <p>Your privacy is important to us. This privacy policy explains how we collect, use, and safeguard your information when you visit our website.</p>
            </section>

            <section className="privacy-section">
            <h2>Information We Collect</h2>
            <p>We may collect personal information from you when you:</p>
            <ul>
                <li>Register on our site</li>
                <li>Subscribe to our newsletter</li>
                <li>Fill out a form</li>
                <li>Use our services</li>
            </ul>
            <p>The types of information we may collect include:</p>
            <ul>
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Address</li>
                <li>Any other information you provide us</li>
            </ul>
            </section>

            <section className="privacy-section">
                <h2>How We Use Your Information</h2>
                <p>We use the information we collect for various purposes, including:</p>
                <ul>
                    <li>To improve our website</li>
                    <li>To provide customer support</li>
                    <li>To send periodic emails with updates or information</li>
                    <li>To process transactions</li>
                </ul>
            </section>

            <section className="privacy-section">
                <h2>Data Protection</h2>
                <p>We implement various security measures to maintain the safety of your personal information. Your personal data is stored in secure networks and is accessible only by a limited number of persons who have special access rights.</p>
            </section>

            <section className="privacy-section">
                <h2>Cookies</h2>
                <p>Our website uses cookies to enhance user experience. You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer.</p>
            </section>

            <section className="privacy-section">
                <h2>Third-Party Disclosure</h2>
                <p>We do not sell, trade, or otherwise transfer your Personally Identifiable Information to outside parties unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website.</p>
            </section>

            <section className="privacy-section">
                <h2>Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                    <li>Request access to the personal information we hold about you.</li>
                    <li>Request correction of any inaccuracies in your personal information.</li>
                    <li>Request deletion of your personal information.</li>
                    <li>Withdraw your consent to our processing of your personal information.</li>
                </ul>
            </section>

            <section className="privacy-section">
                <h2>Changes to Our Privacy Policy</h2>
                <p>We may update our privacy policy from time to time. We will notify you about significant changes in the way we treat personal information by sending a notice to the primary email address specified in your account or by placing a prominent notice on our site.</p>
            </section>

            <section className="privacy-section">
                <h2>Contact Us</h2>
                <p>If you have any questions about this privacy policy, please contact us:</p>
                <p>Email: admin@tlpapp.org.za</p>
                <p>Phone: 065-636-4649 </p>
            </section>
            <Footer />
    </div>
  )
}

export default PrivacyPolicy
