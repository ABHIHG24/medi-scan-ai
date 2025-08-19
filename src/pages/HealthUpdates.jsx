import React, { useState, useEffect, useRef, useCallback } from "react";

const HealthUpdates = () => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const observerRef = useRef();

  const fetchHealthNews = async (pageNum) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=health+medicine&language=en&sortBy=publishedAt&pageSize=5&page=${pageNum}&apiKey=cd4de6e1a55f46d2a8230727eda6ecd0`
      );
      const data = await response.json();
      if (data.status === "ok") {
        // Filter out articles that do not have a description or image
        const usefulArticles = data.articles.filter(
          (article) => article.description && article.urlToImage
        );
        setArticles((prev) => [...prev, ...usefulArticles]);
      } else {
        setError("Error fetching health news.");
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHealthNews(page);
  }, [page]);

  // Setup infinite scroll using Intersection Observer
  const lastArticleRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [loading]
  );

  return (
    <div className="min-h-screen bg-base-200 py-20 px-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Latest Health Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest global health news and updates.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {articles.map((article, index) => {
            const card = (
              <div
                key={index}
                className="card bg-base-100 shadow-xl rounded-2xl overflow-hidden transition-transform hover:scale-105 max-h-[550px]"
              >
                {article.urlToImage && (
                  <figure>
                    <img
                      src={article.urlToImage}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                  </figure>
                )}
                <div className="card-body p-6 flex flex-col h-full">
                  <h3 className="card-title text-2xl font-semibold text-secondary mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-1">
                    {article.description || "No description available."}
                  </p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Read More
                  </a>
                </div>
              </div>
            );

            // Attach ref to the last article element for infinite scroll
            if (articles.length === index + 1) {
              return (
                <div ref={lastArticleRef} key={index}>
                  {card}
                </div>
              );
            }
            return card;
          })}
        </div>

        {/* Loading and Error Messages */}
        {loading && (
          <div className="flex justify-center mt-8">
            <p className="text-xl text-base-content">
              Loading more articles...
            </p>
          </div>
        )}
        {error && (
          <div className="flex justify-center mt-8">
            <p className="text-xl text-red-600">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthUpdates;
