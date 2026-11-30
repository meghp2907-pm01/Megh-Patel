import React from "react";
import { useNavigate } from "react-router-dom";
import "./Services.css";

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: "💊",
      title: "Pharmaceutical Supply",
      desc: "We supply a wide range of pharmaceutical medicines to pharmacies and medical stores."
    },
    {
      icon: "📦",
      title: "Wholesale Distribution",
      desc: "We provide wholesale medicine distribution for medical shops and healthcare businesses."
    },
    {
      icon: "🚚",
      title: "Doorstep Delivery",
      desc: "We focus on safe, secure and timely delivery of pharmaceutical orders."
    },
    {
      icon: "🏥",
      title: "Medical Products",
      desc: "We provide healthcare and medical products to our business customers."
    },
    {
      icon: "📋",
      title: "Order Processing",
      desc: "Easy order management and proper handling of customer requirements."
    },
    {
      icon: "🤝",
      title: "Business Support",
      desc: "We build strong business relationships through reliable customer support."
    }
  ];

  return (
    <div className="services-page">

      {/* Header */}
      <section className="service-header">
        <h1>Our Services</h1>
        <p>
          Reliable Pharmaceutical Wholesale
          & Distribution Services
        </p>
      </section>

      {/* Introduction */}
      <section className="service-intro">
        <h2>What We Do</h2>
        <p>
          Shree Sai Enterprise is committed to providing
          quality pharmaceutical products and wholesale
          distribution services. We serve medical stores,
          pharmacies and healthcare businesses with
          dedication and trust.
        </p>
      </section>

      {/* Services */}
      <section className="service-list">
        <h2>Our Business Services</h2>
        <p className="service-subtitle">
          Complete pharmaceutical distribution solutions
          for your business.
        </p>

        <div className="service-grid">

          {services.map((item, index) => (
            <div className="service-box" key={index}>
              <div className="service-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <span>Reliable Service ✓</span>
            </div>
          ))}

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="service-benefits">
        <h2>Why Choose Shree Sai Enterprise?</h2>

        <div className="benefit-grid">
          <div>
            <h3>✓ Quality Products</h3>
            <p>Focus on genuine pharmaceutical products.</p>
          </div>

          <div>
            <h3>✓ Trusted Business</h3>
            <p>Building long-term relationships with customers.</p>
          </div>

          <div>
            <h3>✓ Timely Service</h3>
            <p>Dedicated support for customer orders.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="service-contact">
        <h2>Partner With Us!</h2>

        <p>
          Looking for a reliable pharmaceutical
          wholesale distributor?
          We are ready to serve your business.
        </p>

        <button onClick={() => navigate("/contact")}>
          Contact Us →
        </button>
      </section>

    </div>
  );
}

export default Services;
