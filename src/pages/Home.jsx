import Navbar from '../component/Navbar';
import CategoryBar from '../component/CategoryBar';
import NewsList from '../component/NewsList';
import { fetchNews } from '../services/newsApi';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

function Home() {
  const [keyWord, setKeyword] = useState("");
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [cat, setCat] = useState(() => {
    return localStorage.getItem("selectedCategory") || "general";
  });
  const [bookmarkedUrls, setBookmarkedUrls] = useState([]);

  const resetHome = () => {
    setKeyword("");
    setCat("general");
    localStorage.setItem("selectedCategory", "general");
  };

  useEffect(() => {
    let active = true;
    async function fetchData() {
      try {
        setIsLoading(true);
        setError("");
        const data = await fetchNews(cat, keyWord);
        if (active) {
          setArticles(data);
          setIsLoading(false);
        }
      } catch (err) {
        console.error("Error fetching news:", err);
        if (active) {
          setError(err.message || "Something went wrong");
          setIsLoading(false);
        }
      }
    }
    fetchData();
    return () => {
      active = false;
    };
  }, [cat, keyWord]);

  useEffect(() => {
    async function fetchBookmarkedUrls() {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/bookmarks/get`);
        const urls = res.data.map((item) => item.url);
        setBookmarkedUrls(urls);
      } catch (err) {
        console.log("Error fetching bookmarks:", err);
      }
    }
    
    fetchBookmarkedUrls();
    
    const handleBookmarksUpdate = () => {
      fetchBookmarkedUrls();
    };
    
    window.addEventListener('bookmarksUpdated', handleBookmarksUpdate);
    return () => window.removeEventListener('bookmarksUpdated', handleBookmarksUpdate);
  }, []);

  function sendData(datas) {
    setKeyword(datas);
  }

  return (
    <div className="home-container">
      <Navbar sendData={sendData} setKeyword={setKeyword} keyWord={keyWord} resetHome={resetHome} />
      <div className="controls-container">
        <CategoryBar fun={(newCat) => {
          setCat(newCat);
          localStorage.setItem("selectedCategory", newCat);
        }} activeCategory={cat} />
      </div>
      {keyWord && <p>Showing results for "{keyWord}"</p>}
      {
        isLoading ? (
          <div className="loading-container">
            <div className="loading-text">
              Loading News<span className="loading-dots"></span>
            </div>
          </div>
        ) : error ? (
          <p className="page-message error-message">{error}</p>
        ) : articles.length === 0 ? (
          <p>No articles found</p>
        ) : (
          <NewsList articles={articles} bookmarkedUrls={bookmarkedUrls} />
        )
      }
    </div>
  );
}

export default Home;