
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Destinations.css";

// Destination image mapping
const getDestinationImage = (destination) => {
  const name = (destination.name || "").toLowerCase();

  if (name.includes("maasai mara")) {
    return "/images/maasai-mara.png";
  }

  if (name.includes("diani")) {
    return "/images/diani.png";
  }

  if (name.includes("kilimanjaro")) {
    return "/images/kilimanjaro.png";
  }

  if (name.includes("amboseli")) {
    return "/images/amboseli.png";
  }

  if (name.includes("nakuru")) {
    return "/images/lake-nakuru.png";
  }

  if (name.includes("samburu")) {
    return "/images/samburu.png";
  }

  if (name.includes("zanzibar")) {
    return "/images/zanzibar.png";
  }

  if (name.includes("bwindi")) {
    return "/images/bwindi.png";
  }

  return "/images/maasai-mara.png";
};

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/destinations/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load destinations.");
        }

        return response.json();
      })
      .then((data) => {
        setDestinations(
          Array.isArray(data) ? data : data.results || []
        );
      })
      .catch((error) => {
        console.error("Error fetching destinations:", error);
        setError("We couldn't load our destinations. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="destination-status" role="status">
        <h2>Discovering destinations...</h2>
        <p>Preparing your next adventure.</p>
      </div>
    );
  }

  return (
    <main className="destinations-page">

      {/* DESTINATION HERO */}
      <section className="destination-hero">
        <div className="destination-hero-overlay"></div>

        <div className="destination-hero-content">
          <span className="eyebrow">
            YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h1>
            Discover Extraordinary
            <span> Destinations.</span>
          </h1>

          <p>
            From the breathtaking landscapes of Kenya to the
            beautiful shores of East Africa, discover journeys
            worth remembering.
          </p>

          <a href="#explore-destinations" className="destination-hero-btn">
            Explore Destinations
          </a>
        </div>
      </section>

      {/* DESTINATION LIST */}
      <section
        className="destination-section"
        id="explore-destinations"
      >
        <div className="destination-heading">
          <span className="eyebrow dark">
            EXPLORE EAST AFRICA
          </span>

          <h2>Find Your Perfect Escape</h2>

          <p className="section-description">
            Discover remarkable places, unforgettable experiences
            and destinations waiting to be explored.
          </p>
        </div>

        {error ? (
          <p className="destination-error" role="alert">{error}</p>
        ) : destinations.length === 0 ? (
          <p className="destination-status">
            New destinations are coming soon.
          </p>
        ) : (
          <div className="destination-grid">

            {destinations.map((destination) => (
              <article
                className="destination-card"
                key={destination.id}
              >

                {/* DESTINATION IMAGE */}
                <div className="destination-image">
                  <img
                    src={
                      destination.image_url ||
                      getDestinationImage(destination)
                    }
                    alt={destination.name}
                    loading="lazy"
                  />

                  <span className="destination-country">
                    {destination.country}
                  </span>
                </div>

                {/* DESTINATION INFORMATION */}
                <div className="destination-info">

                  <h3>{destination.name}</h3>

                  <p className="destination-description">
                    {destination.description}
                  </p>

                  <div className="destination-details">

                    <span>
                      {destination.duration}
                    </span>

                    <strong>
                      KSh{" "}
                      {Number(destination.price).toLocaleString("en-KE")}
                    </strong>

                  </div>

                  <Link
                    to="/tours"
                    className="destination-explore-btn"
                  >
                    Explore Packages
                    <span>→</span>
                  </Link>

                </div>
              </article>
            ))}

          </div>
        )}
      </section>

    </main>
  );
}

export default Destinations;
