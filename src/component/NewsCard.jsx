import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from '../config';

function NewsCard({
  id,
  title,
  description,
  image,
  source,
  publishedAt,
  url,
  articles,
  showBookmark = true,
  isPreBookmarked = false,
  onBookmarkDeleted = null,
  isBookmarkPage = false,
}) {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(isPreBookmarked);
  const navigate = useNavigate();
  const sourceName = source?.name || source || "Unknown";

  const bookmarkArticle = {
    title,
    description: description || "",
    image: image || "",
    source: sourceName,
    publishedAt: publishedAt || new Date().toISOString(),
    url,
  };

  const historyArticle = {
    title,
    description: description || "",
    source: sourceName,
    url,
  };

  const showMessage = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  async function openArticle() {
    if (title && url) {
      try {
        await axios.post(`${API_BASE_URL}/api/history/add`, historyArticle);
      } catch (err) {
        console.log("History error:", err);
      }
    }

    navigate("/news/id", { state: { articles } });
  }

  async function handleReadMore(e) {
    e.stopPropagation();
    await openArticle();
  }

  async function handleBookmarkClick(e) {
    e.stopPropagation();

    if (!title || !url) {
      showMessage("Cannot bookmark: missing article data");
      return;
    }

    if (isBookmarkPage && isBookmarked) {
      try {
        await axios.delete(`${API_BASE_URL}/api/bookmarks/delete/${id}`);
        setIsBookmarked(false);
        showMessage("Removed from bookmarks");
        if (onBookmarkDeleted) onBookmarkDeleted();
      } catch (err) {
        console.log("Delete error:", err);
        showMessage("Failed to remove bookmark");
      }
    } else if (!isBookmarkPage && !isBookmarked) {
      try {
        await axios.post(`${API_BASE_URL}/api/bookmarks/add`, bookmarkArticle);
        setIsBookmarked(true);
        showMessage("Added to bookmarks");
      } catch (err) {
        console.log("Bookmark error:", err);
        showMessage("Failed to bookmark");
      }
    }

    window.dispatchEvent(new Event("bookmarksUpdated"));
  }

  const defaultImage = "https://placehold.co/600x400/e2e8f0/475569?text=News";

  return (
    <>
      {showPopup && <div className="bookmark-popup">{popupMessage}</div>}

      <div className="news-card" onClick={openArticle}>
        {showBookmark && (
          <button
            className="bookmark-button"
            onClick={handleBookmarkClick}
            aria-label="Bookmark article"
            disabled={!isBookmarkPage && isBookmarked}
            title={!isBookmarkPage && isBookmarked ? "Remove from Bookmarks page" : "Bookmark article"}
          >
            {isBookmarked ? "★" : "✩"}
          </button>
        )}

        <div className="news-card-image">
          <img
            src={image || defaultImage}
            alt={title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultImage;
            }}
          />
        </div>

        <div className="news-card-content">
          <h3 className="news-title">{title}</h3>
          <p className="news-description">{description}</p>
          <div className="news-meta">
            <span className="news-source">{sourceName}</span>
            {publishedAt && (
              <span className="news-date">
                {new Date(publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            )}
          </div>
        </div>

        <button className="read-more-button" onClick={handleReadMore}>
          Read More
        </button>
      </div>
    </>
  );
}

export default NewsCard;
