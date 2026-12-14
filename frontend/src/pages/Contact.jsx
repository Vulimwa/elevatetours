

import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone: "",
    destination: "",
    travel_date: "",
    travellers: 1,
    message: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE BOOKING SUBMISSION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/bookings/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Booking errors:", data);
        throw new Error(
          "Unable to submit your enquiry. Please check your details."
        );
      }

      setMessage(
        "Thank you! Your booking enquiry has been submitted successfully. Our team will be in touch."
      );

      setFormData({
        customer_name: "",
        email: "",
        phone: "",
        destination: "",
        travel_date: "",
        travellers: 1,
        message: "",
      });

    } catch (error) {
      console.error("Submission error:", error);
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <h1>Plan Your Next Adventure</h1>
        <p>
          Tell us where you want to go. We'll help you plan the journey.
        </p>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="booking-section">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">

          <span className="contact-eyebrow">GET IN TOUCH</span>

          <h2>Let's Make Your Next Journey Extraordinary.</h2>

          <p className="contact-description">
            Whether you're dreaming of a wildlife safari, a relaxing
            coastal escape or an unforgettable East African adventure,
            our team is ready to help you plan your journey.
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-icon">☎</div>
              <div>
                <h3>Call Us</h3>
                <a href="tel:+254796682590">
                  +254 796 682 590
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">✉</div>
              <div>
                <h3>Email Us</h3>
                <a href="mailto:ELEVATE143@GMAIL.COM">
                  ELEVATE143@GMAIL.COM
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">⌖</div>
              <div>
                <h3>Our Location</h3>
                <p>Nairobi, Kenya</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">✧</div>
              <div>
                <h3>Travel Support</h3>
                <p>
                  We're here to help you plan your next adventure.
                </p>
              </div>
            </div>

          </div>

          <div className="contact-brand">
            <h3>Elevate Tours & Travel</h3>
            <p>
              Explore more. Experience more. Elevate your journey.
            </p>
          </div>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/254796682590?text=Hello%20Elevate%20Tours%20%26%20Travel!%20I%20would%20like%20to%20make%20a%20travel%20enquiry."
            className="whatsapp-contact"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="whatsapp-icon">✆</span>
            Chat with us on WhatsApp
            <span className="whatsapp-arrow">↗</span>
          </a>

        </div>

        {/* BOOKING FORM */}
        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-heading">
            <span>START YOUR JOURNEY</span>
            <h2>Send Us Your Travel Enquiry</h2>
            <p>
              Share your travel plans with us. We'll help you create
              an unforgettable experience.
            </p>
          </div>

          <label>Full Name</label>
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          
<label>Choose Destination</label>
<select
  name="destination"
  value={formData.destination}
  onChange={handleChange}
  required
>
  <option value="">Select your preferred destination</option>
  <option value="Maasai Mara">Maasai Mara, Kenya</option>
  <option value="Diani Beach">Diani Beach, Kenya</option>
  <option value="Amboseli">Amboseli National Park, Kenya</option>
  <option value="Lake Nakuru">Lake Nakuru, Kenya</option>
  <option value="Samburu">Samburu, Kenya</option>
  <option value="Mount Kilimanjaro">Mount Kilimanjaro, Tanzania</option>
  <option value="Zanzibar">Zanzibar, Tanzania</option>
  <option value="Bwindi">Bwindi Impenetrable Forest, Uganda</option>
  <option value="Other">Other destination</option>
</select>


          <label>Travel Date</label>
          <input
            type="date"
            name="travel_date"
            value={formData.travel_date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            required
          />

          <label>Number of Travellers</label>
          <input
            type="number"
            name="travellers"
            min="1"
            value={formData.travellers}
            onChange={handleChange}
            required
          />

          <label>Additional Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us more about your trip..."
            rows="4"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Booking Enquiry"}
          </button>

          {message && (
            <div
              className={`form-message ${
                message.includes("successfully") ? "success" : "error"
              }`}
              role="status"
              aria-live="polite"
            >
              {message}
            </div>
          )}

        </form>

      </section>
    </div>
  );
}

export default Contact;
