
import { useEffect, useState } from "react";
import "./Home.css";


const API_URL = "http://127.0.0.1:8000/api/tours/";


const destinations = [
  {
    name: "Maasai Mara",
    country: "Kenya",
    image: "/images/maasai-mara.png",
    description: "Experience the magic of the African wilderness.",
  },
  {
    name: "Diani Beach",
    country: "Kenya",
    image: "/images/diani.png",
    description: "Escape to pristine beaches and turquoise waters.",
  },
  {
    name: "Mount Kilimanjaro",
    country: "Tanzania",
    image: "/images/kilimanjaro.png",
    description: "Discover breathtaking mountain adventures.",
  },
  {
    name: "Amboseli National Park",
    country: "Kenya",
    image: "/images/amboseli.png",
    description: "Discover elephants beneath Mount Kilimanjaro.",
  },
  {
    name: "Lake Nakuru",
    country: "Kenya",
    image: "/images/lake-nakuru.png",
    description: "Explore beautiful lakeside landscapes and wildlife.",
  },
  {
    name: "Samburu National Reserve",
    country: "Kenya",
    image: "/images/samburu.png",
    description: "Discover the unique wildlife of northern Kenya.",
  },
  {
    name: "Zanzibar",
    country: "Tanzania",
    image: "/images/zanzibar.png",
    description: "Experience tropical beaches and island culture.",
  },
  {
    name: "Bwindi Impenetrable Forest",
    country: "Uganda",
    image: "/images/bwindi.png",
    description: "Explore the beauty of Uganda's tropical forests.",
  },
];


const getTourImage = (tour) => {
  const destination = (tour.destination || "").toLowerCase();
  const tourName = (tour.name || tour.title || "").toLowerCase();

  if (destination.includes("mara") || tourName.includes("mara")) {
    return "/images/maasai-mara.png";
  }

  if (destination.includes("amboseli") || tourName.includes("amboseli")) {
    return "/images/amboseli.png";
  }

  if (destination.includes("diani") || tourName.includes("diani")) {
    return "/images/diani.png";
  }

  if (destination.includes("kilimanjaro") || tourName.includes("kilimanjaro")) {
    return "/images/kilimanjaro.png";
  }

  if (destination.includes("zanzibar") || tourName.includes("zanzibar")) {
    return "/images/zanzibar.png";
  }

  return "/images/maasai-mara.png";
};


function Home() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState({
    destination: "",
    date: "",
    travellers: "2",
  });

  // Fetch tour packages from Django REST API
  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to load tour packages.");
        }

        const data = await response.json();

        // Supports either a normal array or DRF pagination
        setTours(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({
      destination: search.destination,
      date: search.date,
      travellers: search.travellers,
    });

    window.location.href = `/tours?${params.toString()}`;
  };

  return (
    <main className="elevate-home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">
            DISCOVER MORE. EXPERIENCE MORE.
          </span>

          <h1>
            Journeys That
            <br />
            <span>Elevate Your World.</span>
          </h1>

          <p>
            Explore extraordinary destinations, experience
            unforgettable adventures and create memories
            that last a lifetime.
          </p>

          <div className="hero-actions">
            <a href="/tours" className="btn-primary">
              Explore Our Tours <span>→</span>
            </a>

            <a href="/about" className="btn-outline">
              Discover Elevate
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 — EXPLORE THE EXTRAORDINARY</span>
          <span>KENYA · AFRICA · THE WORLD</span>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="search-wrapper">
        <form className="search-box" onSubmit={handleSearch}>
          <div className="search-field">
            <label>DESTINATION</label>
            <input
              type="text"
              placeholder="Where would you like to go?"
              value={search.destination}
              onChange={(e) =>
                setSearch({ ...search, destination: e.target.value })
              }
            />
          </div>

          <div className="search-field">
            <label>TRAVEL DATE</label>
            <input
              type="date"
              value={search.date}
              onChange={(e) =>
                setSearch({ ...search, date: e.target.value })
              }
            />
          </div>

          <div className="search-field">
            <label>TRAVELLERS</label>
            <select
              value={search.travellers}
              onChange={(e) =>
                setSearch({ ...search, travellers: e.target.value })
              }
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? "Traveller" : "Travellers"}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="search-button">
            Search Trips →
          </button>
        </form>
      </section>

      {/* INTRODUCTION */}
 
      {/* INTRODUCTION */}
      <section className="intro section-padding">
        <div className="intro-label">
          <span className="intro-line"></span>
          OUR PHILOSOPHY
        </div>

        <div className="intro-content">
          <div className="intro-heading">
            <span className="eyebrow dark">WELCOME TO ELEVATE TOURS & TRAVEL</span>

            <h2>
              Not just places.
              <br />
              <span>Meaningful journeys.</span>
            </h2>
          </div>

          <div className="intro-description">
            <p>
              Every destination has a story, and every journey creates
              an opportunity to discover something extraordinary.
              At Elevate Tours & Travel, we bring the two together
              through thoughtfully curated experiences across Kenya,
              East Africa and beyond.
            </p>

            <p>
              From unforgettable safari adventures to peaceful coastal
              escapes, we make exploring the world feel inspiring,
              personal and seamless.
            </p>

            <a href="/about" className="text-link">
              Discover Our Story <span>→</span>
            </a>
          </div>
        </div>
      </section>


      {/* DESTINATIONS */}
      <section className="destinations section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark">EXPLORE THE WORLD</span>
            <h2>Destinations worth discovering.</h2>
          </div>

          <a href="/destinations" className="text-link">
            View All Destinations →
          </a>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <a
              href={`/destinations?search=${encodeURIComponent(destination.name)}`}
              className="destination-card"
              key={destination.name}
            >
              <img
                src={destination.image}
                alt={destination.name}
                loading="lazy"
              />

              <div className="destination-overlay">
                <span>{destination.country}</span>
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <span className="discover-link">Discover destination ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TOUR PACKAGES */}
      
<section className="tours section-padding">
  <div className="section-heading">
    <div>
      <span className="eyebrow dark">CURATED EXPERIENCES</span>
      <h2>Journeys designed around you.</h2>
    </div>

    <a href="/tours" className="text-link">
      Explore All Tours →
    </a>
  </div>

  {loading ? (
    <p className="status-message">
      Loading our experiences...
    </p>
  ) : error ? (
    <p className="status-message error">
      {error}
    </p>
  ) : tours.length === 0 ? (
    <p className="status-message">
      New travel experiences are coming soon.
    </p>
  ) : (
    <div className="tour-grid">
      {tours.map((tour) => (
        <article className="tour-card" key={tour.id}>

          {/* Tour Image */}
          <div className="tour-image">
            <img
              src={getTourImage(tour)}
              alt={tour.name || tour.title || "Tour destination"}
              loading="lazy"
            />

            <span className="tour-tag">
              FEATURED EXPERIENCE
            </span>
          </div>

          {/* Tour Information */}
          <div className="tour-content">

            <span className="tour-location">
              {tour.destination}
            </span>

            <h3 className="tour-title">
              {tour.name || tour.title}
            </h3>

            <p className="tour-description">
              {tour.description}
            </p>

            <div className="tour-card-footer">
              <div className="tour-price">
                <span>Starting from</span>

                <strong>
                  {tour.currency || "KES"}{" "}
                  {Number(tour.price).toLocaleString("en-KE")}
                </strong>
              </div>

              <a href="/contact" className="tour-book-btn">
                Explore Tour →
              </a>
            </div>

          </div>
        </article>
      ))}
    </div>
  )}
</section>

      {/* WHY CHOOSE US */}
      <section className="why-us section-padding">
        <div className="why-content">
          <span className="eyebrow">THE ELEVATE DIFFERENCE</span>

          <h2>
            Exceptional journeys.
            <br />
            Thoughtful experiences.
          </h2>

          <p>
            We go beyond ordinary travel planning to create
            experiences that inspire, connect and leave lasting
            impressions.
          </p>

          <a href="/about" className="btn-primary">
            Why Travel With Us →
          </a>
        </div>

        <div className="features">
          <div className="feature">
            <span>01</span>
            <h3>Personalised Experiences</h3>
            <p>Journeys thoughtfully tailored to your interests.</p>
          </div>

          <div className="feature">
            <span>02</span>
            <h3>Exceptional Service</h3>
            <p>Professional support throughout your journey.</p>
          </div>

          <div className="feature">
            <span>03</span>
            <h3>Memorable Destinations</h3>
            <p>Discover remarkable places and authentic experiences.</p>
          </div>

          <div className="feature">
            <span>04</span>
            <h3>Seamless Planning</h3>
            <p>Enjoy a smoother, more convenient travel experience.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>
          The world is waiting.
          <br />
          <span>Let's take you there.</span>
        </h2>

        <p>Start planning a journey worth remembering.</p>

        <a href="/contact" className="btn-primary">
          Start Your Journey →
        </a>
      </section>

    </main>
  );
}

export default Home;
