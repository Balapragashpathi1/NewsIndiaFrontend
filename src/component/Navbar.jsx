import SearchBar from "./SearchBar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from '../config';

function Navbar({ sendData, setKeyword, keyWord, resetHome }) {
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme !== "light";
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookmarksCount = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/bookmarks/get`);
        setBookmarksCount(Array.isArray(res.data) ? res.data.length : 0);
      } catch (err) {
        console.log("Error fetching bookmarks count:", err);
      }
    };

    fetchBookmarksCount();
    window.addEventListener("bookmarksUpdated", fetchBookmarksCount);
    return () => window.removeEventListener("bookmarksUpdated", fetchBookmarksCount);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
      const savedTheme = localStorage.getItem("theme");
      if (!savedTheme) localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((current) => {
      const nextIsDark = !current;
      document.body.classList.toggle("dark-mode", nextIsDark);
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
      return nextIsDark;
    });
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-brand" onClick={() => {
        if (resetHome) {
          resetHome();
        } else {
          localStorage.setItem("selectedCategory", "general");
        }
        navigate("/");
      }}>
        <span>Live</span>
        <span>News</span>
      </h2>

      <div className="navbar-controls">
        {sendData && (
          <SearchBar sendData={sendData} setKeyword={setKeyword} keyWord={keyWord} />
        )}

        <button className="nav-bookmark-button" onClick={() => navigate("/bookmarks")}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
          </svg>
          Bookmarks {bookmarksCount > 0 && <span className="bookmark-badge">{bookmarksCount}</span>}
        </button>

        <button className="nav-history-button" onClick={() => navigate("/history")}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 3a9 9 0 0 0-9 9H1l4 4 4-4H6a7 7 0 1 1 2.05 4.95l-1.42 1.42A9 9 0 1 0 13 3zm-1 4v6l5 3 .9-1.48-3.9-2.32V7h-2z" />
          </svg>
          History
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
