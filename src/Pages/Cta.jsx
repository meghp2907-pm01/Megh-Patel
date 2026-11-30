
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cta.css";

function CTA() {
  const navigate = useNavigate();

  return (
    <div className="cta">

      {/* Main CTA Section */}

      <div className="cta-content">
        <h1>Your Health, Our Priority</h1>

        <h2>Welcome to Shree Sai Enterprise</h2>

        <p>
          Your trusted pharmaceutical distribution partner.
          We are committed to supplying quality medicines,
          healthcare products and medical essentials to
          pharmacies, hospitals and healthcare providers.
        </p>

        <p>
          We believe in quality, trust and reliable service.
          Our goal is to support better healthcare through
          professional pharmaceutical distribution.
        </p>

        <div className="cta-buttons">
          <button onClick={() => navigate("/services")}>
            Explore Services
          </button>

          <button onClick={() => navigate("/contact")}>
            Contact Us
          </button>
        </div>
      </div>

      {/* Features Section */}

      <div className="cta-features">

        <div className="cta-card">
          <h2>💊</h2>
          <h3>Quality Medicines</h3>
          <p>
            We focus on supplying genuine pharmaceutical
            products from authorized sources.
          </p>
        </div>

        <div className="cta-card">
          <h2>🏥</h2>
          <h3>Healthcare Products</h3>
          <p>
            Supporting pharmacies and healthcare providers
            with medical and healthcare essentials.
          </p>
        </div>

        <div className="cta-card">
          <h2>🚚</h2>
          <h3>Reliable Distribution</h3>
          <p>
            Organized order processing and dependable
            product distribution services.
          </p>
        </div>

        <div className="cta-card">
          <h2>🤝</h2>
          <h3>Customer Support</h3>
          <p>
            We believe in building strong relationships
            through trust and professional service.
          </p>
        </div>

      </div>

      {/* Bottom Section */}

      <div className="cta-bottom">
        <h2>Looking for a Trusted Pharmaceutical Distributor?</h2>

        <p>
          Connect with Shree Sai Enterprise for pharmaceutical
          distribution enquiries and Generic product
          requirements.
        </p>

        <button onClick={() => navigate("/contact")}>
          Get In Touch
        </button>
      </div>

    </div>
  );
}

export default CTA;
