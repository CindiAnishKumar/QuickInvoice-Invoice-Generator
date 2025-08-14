import React, { useMemo } from "react";
import "./LandingPage.css";

export default function LandingPage() {
  // Bright & clean modern colors (Steps section)
  const colors = [
    { circle: "#FF4D4F", light: "#FFE2E3" }, // Fresh Red
    { circle: "#00C853", light: "#D5F5E3" }, // Leaf Green
    { circle: "#FF9100", light: "#FFE7CC" }, // Vibrant Orange
    { circle: "#2979FF", light: "#D6E4FF" }, // Bright Blue
    { circle: "#9C27B0", light: "#F3E5F5" }, // Rich Purple
    { circle: "#FFC400", light: "#FFF7D1" }, // Sunny Yellow
  ];

  // Shuffle colors for steps
  const shuffledColors = useMemo(() => {
    const arr = [...colors];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 4);
  }, []);

  const steps = [
    { title: "Enter Details", text: "Quickly fill in your client's information, item descriptions, quantities, and prices. Our intuitive form makes it a breeze." },
    { title: "Choose Template", text: "Browse our gallery of professionally designed templates. Pick one that matches your brand and style." },
    { title: "Preview Invoice", text: "See exactly how your invoice will look before sending it. Make any last-minute adjustments with ease." },
    { title: "Download & Save", text: "Download your invoice as a PDF, send it directly via email, or save it for your records and future reference." },
  ];

  // Smooth scroll for Learn More button (to Steps)
  const handleScroll = (e) => {
    e.preventDefault();
    const target = document.querySelector("#steps-section");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Effortless Invoicing. Professional Results.</h1>
        <p>
          Stop wrestling with spreadsheets. QuickInvoice helps you create and send
          beautiful invoices in minutes, so you get paid faster.
        </p>
        <div className="buttons">
          <button className="primary">Generate Your First Invoice</button>
          <a href="#steps-section" className="secondary" onClick={handleScroll}>
            Learn More
          </a>
        </div>
      </section>

      {/* Steps Section */}
      <section id="steps-section" className="steps">
        <h2>
          Get Started in <span>4 Simple Steps</span>
        </h2>
        <div className="steps-container">
          <div className="steps-grid">
            {steps.map((step, index) => {
              const colorSet = shuffledColors[index];
              return (
                <div className="step-card" key={index}>
                  <div className="step-top" style={{ backgroundColor: colorSet.light }}>
                    <div className="step-number" style={{ backgroundColor: colorSet.circle }}>
                      {index + 1}
                    </div>
                  </div>
                  <div className="step-bottom">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose QuickInvoice (3rd section) */}
      <section className="why">
        <h2 className="why-title"><span>Why Choose QuickInvoice ?</span></h2>
        <div className="why-container">

          {/* Row 1: image LEFT, text RIGHT */}
          <div className="feature-row">
            <div className="feature-image">
              <div className="img-frame">
                <span className="img-placeholder">Upload image 1 (why-1.png)</span>
                <img src="public/images/1st image.png" alt="Easy to fill invoice details" />
              </div>
            </div>
            <div className="feature-content">
              <h3>Easy to fill invoice details</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <ul className="feature-list">
                <li>Curated list of templates from gallery.</li>
                <li>Add your logo and invoice details.</li>
                <li>Tailor fields to your needs.</li>
              </ul>
            </div>
          </div>

          {/* Row 2: image RIGHT, text LEFT */}
          <div className="feature-row reverse">
            <div className="feature-image">
              <div className="img-frame">
                <span className="img-placeholder">Upload image 2 (why-2.png)</span>
                <img src="public/images/2nd Image.png" alt="Beautiful Dashboard" />
              </div>
            </div>
            <div className="feature-content">
              <h3>Beautiful Dashboard</h3>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <ul className="feature-list">
                <li>View the previous invoices.</li>
                <li>Your saved invoices with thumbnail.</li>
                <li>Reuse one or more invoices.</li>
                <li>Track the invoices.</li>
              </ul>
            </div>
          </div>

          {/* Row 3: image LEFT, text RIGHT */}
          <div className="feature-row">
            <div className="feature-image">
              <div className="img-frame">
                <span className="img-placeholder">Upload image 3 (why-3.png)</span>
                <img src="public/images/3rd image.png" alt="Invoice Preview with Action Buttons" />
              </div>
            </div>
            <div className="feature-content">
              <h3>Invoice Preview with Action Buttons</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <ul className="feature-list">
                <li>Live preview.</li>
                <li>Switch between multiple invoices.</li>
                <li>One click to Save, Download and Delete invoices.</li>
              </ul>
            </div>
          </div>

          {/* Row 4: image RIGHT, text LEFT */}
          <div className="feature-row reverse">
            <div className="feature-image">
              <div className="img-frame">
                <span className="img-placeholder">Upload image 4 (why-4.png)</span>
                <img src="public/images/4th image.png" alt="Send invoices instantly" />
              </div>
            </div>
            <div className="feature-content">
              <h3>Send invoices instantly</h3>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <ul className="feature-list">
                <li>Send invoices instantly without leaving the application.</li>
                <li>One click to send invoices.</li>
                <li>Send unlimited invoices.</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Call To Action (4th section) */}
      <section className="cta">
        <h1>Ready to Streamline Your Invoicing?</h1>
        <p>
          Join thousands of freelancers and small businesses who trust QuickInvoice.
          <br />
          Start creating professional invoices today – it’s fast,<br /> easy, and effective!
        </p>
        <button className="cta-btn">Start Generating Invoices Now</button>
        <p className="cta-subtext">
          (This will lead to the invoice generation interface)
        </p>
      </section>
      {/* Footer Section*/}
      <section className="invoice-footer">
          <img src="public/logo.webp" alt="QuickInvoice Logo" className="invoice-footer-logo" />
          <h3 className="invoice-footer-title">QuickInvoice</h3>
          <p className="invoice-footer-text">
            © 2025 QuickInvoice. All Rights Reserved.
          </p>
          <p className="invoice-footer-subtext">
            Crafted with ❤️ for freelancers and small businesses.
          </p>
          <div className="invoice-footer-icons">
            <a href="#" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" aria-label="Facebook">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </section>

    </div>
  );
}
