export default function FeaturedCarousel({ articles }) {
  const slides = articles.filter((a) => a.urlToImage).slice(0, 5);

  if (slides.length === 0) return null;

  return (
    <div
      id="featuredCarousel"
      className="carousel slide carousel-fade featured-carousel shadow-lg mb-5"
      data-bs-ride="carousel"
      data-bs-interval="4500"
    >
      <div className="carousel-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            data-bs-target="#featuredCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? "active" : ""}
            aria-label={`Slide ${i + 1}`}
          ></button>
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((a, i) => (
          <div
            key={i}
            className={"carousel-item " + (i === 0 ? "active" : "")}
          >
            <img src={a.urlToImage} className="d-block w-100" alt={a.title} />
            <div className="carousel-overlay"></div>
            <div className="carousel-caption text-start">
              <span className="badge featured-badge mb-2">
                {a.source?.name || "Featured"}
              </span>
              <h4 className="fw-bold">{a.title}</h4>
              <a
                href={a.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-brown mt-2"
              >
                Read story →
              </a>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#featuredCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#featuredCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}