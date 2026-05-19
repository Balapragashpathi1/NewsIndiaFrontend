import Navbar from '../component/Navbar';
import CategoryBar from '../component/CategoryBar';
import NewsList from '../component/NewsList';
import { fetchNews } from '../services/newsApi';
import { useState, useEffect } from 'react';

function Home() {
  const [keyWord, setKeyword] = useState("");
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cat, setCat] = useState("general");

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(false);
        const data = await fetchNews(cat, keyWord);
        setArticles(data);
        setIsLoading(false);
      } catch (err) {
        setError(true);
        setIsLoading(false);
      }
    }
    fetchData();
  }, [cat, keyWord]);

  function sendData(datas) {
    setKeyword(datas);
  }

  return (
    <div className="home-container">
      <Navbar sendData={sendData} setKeyword={setKeyword} keyWord={keyWord} />
      <div className="controls-container">
        <CategoryBar fun={setCat} activeCategory={cat} />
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
          <p>Something went wrong</p>
        ) : articles.length === 0 ? (
          <p>No articles found</p>
        ) : (
          <NewsList articles={articles} />
        )
      }
    </div>
  );
}

export default Home;