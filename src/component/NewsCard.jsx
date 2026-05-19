import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewsCard({ title, description, image, source, publishedAt, url, articles }) {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const existingBookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  const alreadyBookmarked = existingBookmarks.some((item) => item.url === url);

  const [isBookmarked, setIsBookmarked] = useState(alreadyBookmarked);
  const navigate = useNavigate();

  function handleClick(event) {
    event.stopPropagation();
    setIsBookmarked(!isBookmarked);

    const article = {
      title,
      description,
      image,
      source,
      publishedAt,
      url,
      articles,
      content: articles?.content || ""
    };

    const currentBookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    const alreadyExists = currentBookmarks.some((item) => item.url === article.url);

    if (alreadyExists) {
      const updatedBookmarks = currentBookmarks.filter((item) => item.url !== article.url);
      localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));
      setPopupMessage("Removed from bookmarks");
      setIsBookmarked(false);
    } else {
      currentBookmarks.push(article);
      localStorage.setItem("bookmarks", JSON.stringify(currentBookmarks));
      setPopupMessage("Added to bookmarks");
      setIsBookmarked(true);
    }
    window.dispatchEvent(new Event('bookmarksUpdated'));
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  }

  const defaultImage = "https://placehold.co/600x400/e2e8f0/475569?text=News";

  return (
    <>
      {showPopup && (
        <div className="bookmark-popup">
          {popupMessage}
        </div>
      )}

      <div className="news-card" onClick={() => navigate('/news/id', { state: { articles } })}>
        <button className="bookmark-button" onClick={handleClick} aria-label="Bookmark article">
          {isBookmarked ? "★" : "✩"}
        </button>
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
            {source && source.name && (
              <span className="news-source">{source.name}</span>
            )}
            {publishedAt && (
              <span className="news-date">
                {new Date(publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            )}
          </div>
        </div>
        <button className="read-more-button" onClick={(e) => {
          e.stopPropagation();
          navigate('/news/id', { state: { articles } });
        }}>
          Read More
        </button>
      </div>
    </>
  );
}

export default NewsCard;