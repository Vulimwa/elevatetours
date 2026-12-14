
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./TourDetails.css";

const getTourImage = (tour) => {
  const destination = (tour.destination || "").toLowerCase();
  const name = (tour.name || "").toLowerCase();

  if (destination.includes("mara") || name.includes("mara"))
    return "/images/maasai-mara.png";

  if (destination.includes("amboseli") || name.includes("amboseli"))
    return "/images/amboseli.png";

  if (destination.includes("diani") || name.includes("diani"))
    return "/images/diani.png";

  if (destination.includes("kilimanjaro") || name.includes("kilimanjaro"))
    return "/images/kilimanjaro.png";

  if (destination.includes("zanzibar") || name.includes("zanzibar"))
    return "/images/zanzibar.png";

  return "/images/hero-safari.png";
};

function TourDetails() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tours/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load tour details.");
        }
        return response.json();
      })
      .then((data) => {
        const tourList = Array.isArray(data) ? data : data.results || [];
        const selectedTour = tourList.find(
          (item) => String(item.id) === String(id)
        );

        if (!selectedTour) {
          throw new Error("We couldn't find this tour package.");
        }

        setTour(selectedTour);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="tour-details-status">Loading your experience...</p>;
  }

  if (error || !tour) {
    return (
      <main className="tour-details-status">
        <h2>Tour package unavailable</h2>
        <p>{error || "This tour could not be found."}</p>
        <Link to="/tours">Return to Tour Packages</Link>
      </main>
    );
  }

  const image = tour.image || getTourImage(tour);

  return (
    <main className="tour-details-page">
      <section className="tour-details-hero">
        <img
          src={image}
          alt={tour.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = getTourImage(tour);
          }}
        />
        <div className="tour-details-overlay"></div>

        <div className="tour-details-hero-content">
          <Link to="/tours" className="tour-back-link">
            ← Back to all packages
          </Link>

          <span className="tour-details-eyebrow">
            ELEVATE SIGNATURE EXPERIENCE
          </span>

          <h1>{tour.name}</h1>

          <p>{tour.destination || "East Africa"}</p>
        </div>
      </section>

      <div className="tour-details-layout">
        <section className="tour-details-main">
          <span className="tour-details-label">THE EXPERIENCE</span>
          <h2>Discover your next adventure.</h2>

          <p className="tour-overview">
            {tour.description ||
              "Discover an unforgettable travel experience with Elevate Tours & Travel."}
          </p>

          <div className="tour-facts">
            <div>
              <span>DESTINATION</span>
              <strong>{tour.destination || "East Africa"}</strong>
            </div>

            <div>
              <span>DURATION</span>
              <strong>{tour.duration || "Contact us for details"}</strong>
            </div>

            <div>
              <span>EXPERIENCE</span>
              <strong>Curated travel package</strong>
            </div>
          </div>

          <div className="tour-planning-section">
            <span className="tour-details-label">YOUR JOURNEY</span>
            <h2>Plan your experience.</h2>
            <p>
              Every journey deserves thoughtful planning. Contact our team
              for the detailed itinerary, travel arrangements and activities
              available for this package.
            </p>
          </div>

          <div className="tour-planning-section">
            <span className="tour-details-label">TRAVEL WITH CONFIDENCE</span>
            <h2>Package information</h2>
            <p>
              Ask our team to confirm what is included, what is excluded,
              accommodation arrangements and any additional travel costs
              before booking.
            </p>
          </div>
        </section>

        <aside className="tour-booking-card">
          <span className="tour-details-label">YOUR NEXT ADVENTURE</span>
          <p className="tour-price-caption">Starting from</p>

          <h2>
            {tour.currency || "KSh"}{" "}
            {Number(tour.price).toLocaleString()}
          </h2>

          <p className="tour-booking-note">
            Contact our team to discuss availability and plan your trip.
          </p>

          <Link
            to="/contact"
            className="tour-booking-button"
          >
            Enquire About This Tour ↗
          </Link>

          <Link to="/tours" className="tour-all-packages">
            Explore other packages
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default TourDetails;
