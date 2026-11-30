import { useEffect, useState, useRef } from "react";
import NewsItem from "./NewsItem.jsx";
import FeaturedCarousel from "./FeaturedCarousel.jsx";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const PAGE_SIZE = 12;

export default function News({ category, country }) {

  // Store news articles
  const [articles, setArticles] = useState([]);

  // Current page number
  const [page, setPage] = useState(1);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error message
  const [error, setError] = useState("");

  // Check whether more news is available
  const [hasMore, setHasMore] = useState(true);

  // Detect the bottom of the page
  const observerRef = useRef(null);

  // Prevent multiple simultaneous requests
  const isFetchingRef = useRef(false);

  // Track which page has been requested
  const requestedPageRef = useRef(0);


  // Reset news when country or category changes
  useEffect(() => {

    setArticles([]);
    setPage(1);
    setHasMore(true);
    setError("");

  }, [category, country]);


  // Fetch news whenever page, country or category changes
  useEffect(() => {

    const controller = new AbortController();

    const fetchNews = async () => {

      setLoading(true);
      setError("");
      isFetchingRef.current = true;
      requestedPageRef.current = page;

      try {

        let url;

        if (country === "in") {

          // India news
          const query =
            category === "general"
              ? "India"
              : `India AND ${category}`;

          url =
            `https://newsapi.org/v2/everything` +
            `?q=${encodeURIComponent(query)}` +
            `&language=en` +
            `&sortBy=publishedAt` +
            `&pageSize=${PAGE_SIZE}` +
            `&page=${page}` +
            `&apiKey=${API_KEY}`;

        } else {

          // International news
          const query =
            category === "general"
              ? "world"
              : `world AND ${category}`;

          url =
            `https://newsapi.org/v2/everything` +
            `?q=${encodeURIComponent(query)}` +
            `&language=en` +
            `&sortBy=publishedAt` +
            `&pageSize=${PAGE_SIZE}` +
            `&page=${page}` +
            `&apiKey=${API_KEY}`;

        }

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || data.status !== "ok") {
          throw new Error(data.message || "Could not load news");
        }

        const newArticles = data.articles || [];

        // First page: replace old articles
        if (page === 1) {

          setArticles(newArticles);

        } else {

          // Next pages: append new articles
          setArticles((previousArticles) => {

            const existingUrls = new Set(
              previousArticles.map((article) => article.url)
            );

            const uniqueArticles = newArticles.filter(
              (article) => !existingUrls.has(article.url)
            );

            return [...previousArticles, ...uniqueArticles];

          });

        }

        // Check if more news is available
        setHasMore(
          page * PAGE_SIZE < data.totalResults &&
          newArticles.length > 0
        );

      } catch (err) {

        if (err.name !== "AbortError") {
          setError(err.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
          isFetchingRef.current = false;
        }

      }

    };

    fetchNews();

    return () => {
      controller.abort();
    };

  }, [category, country, page]);


  // Infinite scrolling using IntersectionObserver
  useEffect(() => {

    const currentElement = observerRef.current;

    if (!currentElement || !hasMore || loading) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {

        if (
          entries[0].isIntersecting &&
          !isFetchingRef.current &&
          requestedPageRef.current === page &&
          hasMore
        ) {

          setPage((previousPage) => previousPage + 1);

        }

      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0,
      }
    );

    observer.observe(currentElement);

    return () => {
      observer.disconnect();
    };

  }, [loading, hasMore, page]);


  return (

    <div className="container my-4">

      <h4 className="text-center mb-4 section-title">

        Top{" "}
        <span className="text-gradient">
          {category}
        </span>{" "}

        Headlines -{" "}
        {country === "in"
          ? "India 🇮🇳"
          : "International 🌍"}

      </h4>


      {/* Initial loading */}
      {loading && articles.length === 0 && (

        <div className="text-center py-5 loader-wrap">

          <div
            className="spinner-border brown-spinner"
            role="status"
          ></div>

          <p className="mt-3 mb-0">
            Loading news...
          </p>

        </div>

      )}


      {/* Error message */}
      {error && (

        <div className="alert alert-danger error-box">
          {error}
        </div>

      )}


      {/* No news available */}
      {!loading && !error && articles.length === 0 && (

        <div className="text-center py-5">

          <h5>No news available</h5>

          <p>Please try another category.</p>

        </div>

      )}


      {/* Featured carousel */}
      {articles.length > 0 && (

        <FeaturedCarousel articles={articles} />

      )}


      {/* News cards */}
      <div className="row g-4">

        {articles.map((article, index) => (

          <div
            className="col-12 col-md-6 col-lg-4 fade-up"
            style={{
              animationDelay: `${index % PAGE_SIZE * 80}ms`,
            }}
            key={article.url || index}
          >

            <NewsItem
              title={article.title}
              description={article.description}
              imageUrl={article.urlToImage}
              url={article.url}
              source={article.source?.name}
              date={article.publishedAt}
            />

          </div>

        ))}

      </div>


      {/* Loading more news */}
      {loading && articles.length > 0 && (

        <div className="text-center py-4">

          <div
            className="spinner-border brown-spinner"
            role="status"
          ></div>

          <p className="mt-2">
            Loading more news...
          </p>

        </div>

      )}


      {/* Bottom detection element */}
      {hasMore && !error && (

        <div
          ref={observerRef}
          style={{ height: "20px" }}
        ></div>

      )}


      {/* No more news */}
      {!hasMore && articles.length > 0 && !error && (

        <div className="text-center py-4">

          <p className="text-muted">
            You've reached the end of the news.
          </p>

        </div>

      )}

    </div>

  );
}