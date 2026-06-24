import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from '../config';

export default function History() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const loadHistory = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/history/get`);
        if (active) {
          setArticles(Array.isArray(res.data) ? res.data : []);
        }
      } catch (e) {
        console.log("Error fetching history on mount:", e);
        if (active) {
          setArticles([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadHistory();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const handleDeleteArticle = async (e, articleId) => {
    e.stopPropagation();

    if (!articleId) {
      showToast("Cannot remove this history item");
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/api/history/delete/${articleId}`);
      setArticles((prev) => prev.filter((a) => a.id !== articleId));
      showToast("Removed from history");
    } catch (e) {
      console.log("Delete error:", e);
      showToast("Failed to remove from history");
    }
  };

  const handleCardClick = (url) => {
    window.open(url, "_blank");
  };

  return (
    <>
      <Navbar />
      <main className="history-container">
        <div className="history-header">
          <div className="history-actions">
            <button className="history-back-btn" onClick={() => navigate("/")}>
              Back
            </button>
            <button className="history-clear-btn" onClick={() => {
              axios.delete(`${API_BASE_URL}/api/history/delete/all`).then(() => {setArticles([])})}}>Clear History</button>
          </div>
          <h1>Reading History</h1>
          <p className="history-subtitle">
            {articles.length > 0
              ? `You have viewed ${articles.length} article${articles.length !== 1 ? "s" : ""}`
              : "No articles viewed yet"}
          </p>
        </div>

        {showPopup && <div className="history-popup">{popupMessage}</div>}

        {loading ? (
          <div className="history-loading">
            <div className="loading-spinner"></div>
            <p>Loading your reading history...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="empty-history">
            <div className="empty-history-icon">H</div>
            <h2>No History Yet</h2>
            <p>Articles you read will appear here.</p>
            <button className="category-button active" onClick={() => navigate("/")}>
              Explore News
            </button>
          </div>
        ) : (
          <div className="history-list">
            {articles.map((article) => (
              <article
                key={article.id || article.url}
                className="history-card"
                onClick={() => handleCardClick(article.url)}
              >
                <div className="history-card-content">
                  <h3 className="history-title">{article.title}</h3>
                  {article.description && (
                    <p className="history-description">{article.description}</p>
                  )}
                  <div className="history-meta">
                    <span className="history-source">
                      {article.source || "Unknown Source"}
                    </span>
                  </div>
                </div>
                <button
                  className="history-delete-btn"
                  onClick={(e) => handleDeleteArticle(e, article.id)}
                  aria-label="Remove from history"
                  title="Remove from history"
                >
                  x
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
