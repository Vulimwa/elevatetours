import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./TourPackageCard.css";
import "./Tours.css";

const getTourImage = (tour) => {
  const destination = (tour.destination || "").toLowerCase();
  const name = (tour.name || "").toLowerCase();

  if (destination.includes("mara") || name.includes("mara")) {
    return "/images/maasai-mara.png";
  }

  if (destination.includes("amboseli") || name.includes("amboseli")) {
    return "/images/amboseli.png";
  }

  if (destination.includes("diani") || name.includes("diani")) {
    return "/images/diani.png";
  }

  if (destination.includes("kilimanjaro") || name.includes("kilimanjaro")) {
    return "/images/kilimanjaro.png";
  }

  if (destination.includes("zanzibar") || name.includes("zanzibar")) {
    return "/images/zanzibar.png";
  }

  return "/images/hero-safari.png";
};

function Tours() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tours/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load tours");
        }
        return response.json();
      })
      .then((data) => {
        setTours(Array.isArray(data) ? data : data.results || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching tours:", error);
        setError("We couldn't load our tours. Please try again.");
        setLoading(false);
      });
  }, []);

  const filteredTours = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return tours;

    return tours.filter((tour) =>
      `${tour.name || ""} ${tour.destination || ""} ${tour.description || ""}`
        .toLowerCase()
        .includes(search)
    );
  }, [tours, searchTerm]);

  return (
    <main className="tours-page">
      <section className="tours-hero">
        <div className="tours-hero-overlay"></div>

        <div className="tours-hero-content">
          <span className="tours-eyebrow">
            <span></span>
            CURATED EAST AFRICAN EXPERIENCES
          </span>

          <h1>
            Extraordinary
            <br />
            <em>Journeys Begin Here.</em>
          </h1>

          <p>
            Discover thoughtfully selected safari adventures, coastal escapes
            and unforgettable experiences across East Africa.
          </p>

          <a href="#available-packages" className="tours-hero-button">
            Explore Our Packages <span>↗</span>
          </a>
        </div>

        <div className="tours-hero-footer">
          <span>KENYA · TANZANIA · UGANDA</span>
          <span>TRAVEL BEYOND EXPECTATIONS</span>
        </div>
      </section>

      <section className="tours-intro" id="available-packages">
        <div className="tours-intro-heading">
          <span className="tours-section-label">FIND YOUR EXPERIENCE</span>
          <h2>Journeys worth remembering.</h2>
          <p>
            Whether you dream of a wildlife safari or a relaxing coastal
            getaway, discover a journey that speaks to you.
          </p>
        </div>

        <div className="tours-search">
          <label htmlFor="tour-search">Find your next adventure</label>
          <div className="tours-search-field">
            <span aria-hidden="true">⌕</span>
            <input
              id="tour-search"
              type="search"
              placeholder="Search by tour or destination..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="tours-listing">
        {loading && (
          <p className="tours-status" role="status">
            Discovering experiences for you...
          </p>
        )}

        {error && (
          <p className="tours-status tours-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && tours.length === 0 && (
          <p className="tours-status">
            No travel packages are available yet. Please check back soon.
          </p>
        )}

        {!loading && !error && tours.length > 0 && filteredTours.length === 0 && (
          <p className="tours-status">
            No packages match "{searchTerm}". Try another destination or tour
            name.
          </p>
        )}

        <div className="tours-grid">
          {filteredTours.map((tour) => (
            <article className="tour-package-card" key={tour.id}>
              <div className="tour-package-image">
                <img
                  src={tour.image || getTourImage(tour)}
                  alt={tour.name || "East African travel experience"}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getTourImage(tour);
                  }}
                />

                <span className="tour-package-category">
                  {tour.destination || "East Africa"}
                </span>
              </div>

              <div className="tour-package-content">
                <h3>{tour.name}</h3>

                <p className="tour-package-description">
                  {tour.description}
                </p>

                <div className="tour-package-details">
                  <span>
                    {tour.duration || "Tailored itinerary"}
                  </span>
                  <strong className="tour-package-price">
                    {tour.currency || "KSh"}{" "}
                    {Number(tour.price).toLocaleString()}
                  </strong>
                </div>

                <Link
                  to={`/tours/${tour.id}`}
                  className="tour-package-button"
                  aria-label={`View details for ${tour.name}`}
                >
                  Explore Packages <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tours-cta">
        <div>
          <span className="tours-section-label">YOUR NEXT CHAPTER AWAITS</span>
          <h2>Have a journey in mind?</h2>
          <p>
            Let us help you plan a travel experience around your interests
            and schedule.
          </p>
        </div>

        <Link to="/contact" className="tours-cta-button">
          Plan Your Trip <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Tours;
