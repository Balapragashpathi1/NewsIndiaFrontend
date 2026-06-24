import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NewsCard from "./NewsCard";
import { API_BASE_URL } from '../config';

export default function BookMarks() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${API_BASE_URL}/api/bookmarks/get`);
      setArticles(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Error fetching bookmarks:", err);
      setError("Could not load bookmarks. Check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadBookmarks = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/bookmarks/get`);
        if (active) {
          setArticles(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.log("Error fetching bookmarks on mount:", err);
        if (active) {
          setError("Could not load bookmarks. Check if the backend is running.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadBookmarks();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="home-container">
      <div className="bookmarks-header">
        <button className="back-button bookmarks-back-button" onClick={() => navigate("/")}>
          &larr;
        </button>
        <h2>Your Bookmarks</h2>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-text">
            Loading Bookmarks<span className="loading-dots"></span>
          </div>
        </div>
      ) : error ? (
        <p className="page-message error-message">{error}</p>
      ) : articles.length === 0 ? (
        <div className="empty-bookmarks">
          <p>No bookmarks yet. Go explore and save some articles!</p>
          <button className="category-button active" onClick={() => navigate("/")}>
            Explore News
          </button>
        </div>
      ) : (
        <div className="news-list">
          {articles.map((news) => (
            <NewsCard
              id={news.id}
              key={news.id || news.url}
              title={news.title}
              description={news.description}
              image={news.image}
              source={news.source}
              publishedAt={news.publishedAt}
              url={news.url}
              articles={news}
              showBookmark={true}
              isPreBookmarked={true}
              isBookmarkPage={true}
              onBookmarkDeleted={fetchBookmarks}
            />
          ))}
        </div>
      )}
    </div>
  );
}
