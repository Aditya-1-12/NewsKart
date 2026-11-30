const fallbackImage =
  "https://placehold.co/400x220?text=No+Image";

export default function NewsItem({
  title,
  description,
  imageUrl,
  url,
  source,
  date,
}) {

  return (
    <div className="card h-100 news-card">

      <div className="news-img-wrap">

        <img
          src={imageUrl || fallbackImage}
          className="card-img-top"
          alt={title || "News image"}
          style={{
            height: "200px",
            objectFit: "cover",
          }}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
        />

        <span className="badge source-badge">
          {source || "News"}
        </span>

      </div>

      <div className="card-body d-flex flex-column">

        <h6 className="card-title news-title">
          {title}
        </h6>

        <p className="card-text small news-desc">
          {description
            ? description.slice(0, 100) + "..."
            : "No description available."}
        </p>

        <p className="card-text">
          <small className="news-date">
            📅 {date
              ? new Date(date).toLocaleDateString()
              : "Date unavailable"}
          </small>
        </p>

        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-brown mt-auto"
        >
          Read more
        </a>

      </div>

    </div>
  );
}