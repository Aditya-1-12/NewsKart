const categories = [
  "general",
  "business",
  "entertainment",
  "health",
  "science",
  "sports",
  "technology",
];

export default function Navbar({
  category,
  setCategory,
  country,
  setCountry,
}) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top news-navbar">
      <div className="container flex-column">

        <div className="d-flex justify-content-between align-items-center w-100">
          <span className="navbar-brand fw-bold brand-text">
            <span className="brand-dot"></span>
            NewsKart
          </span>

          {/* Country selection */}
          <select
            className="form-select w-auto"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="in">India 🇮🇳</option>
            <option value="international">International 🌍</option> 
                     </select>
        </div>

        {/* Category selection */}
        <div className="d-flex flex-wrap gap-2 justify-content-center py-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={
                "btn btn-sm cat-btn " +
                (category === c ? "active" : "")
              }
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

      </div>
    </nav>
  );
}