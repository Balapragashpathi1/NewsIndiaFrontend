import SearchBar from './SearchBar';
import { useState, useEffect } from 'react';
import BookMarks from './Bookmarks';
import { useNavigate } from 'react-router-dom';

function Navbar({sendData,setKeyword,keyWord}) {
  const [bookmarksCount, setBookmarksCount] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    return saved.length;
  });

  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate=useNavigate();

  useEffect(() => {
    const handleBookmarksUpdate = () => {
      const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
      setBookmarksCount(saved.length);
    };

    window.addEventListener('bookmarksUpdated', handleBookmarksUpdate);
    return () => window.removeEventListener('bookmarksUpdated', handleBookmarksUpdate);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.body.classList.remove('dark-mode');
    } else {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
      if (!savedTheme) localStorage.setItem('theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-brand"><span>Live</span><span>News</span></h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%', maxWidth: '768px', justifyContent: 'space-between' }}>
        <SearchBar sendData={sendData} setKeyword={setKeyword} keyWord={keyWord}/>
       <button className="nav-bookmark-button" onClick={()=> navigate('/bookmarks')}>
         <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
         Bookmarks {bookmarksCount > 0 && <span className="bookmark-badge">{bookmarksCount}</span>}
       </button>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
