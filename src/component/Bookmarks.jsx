import NewsCard from "./NewsCard";
import { useNavigate } from 'react-router-dom';

export default function BookMarks(){
    const article = JSON.parse(localStorage.getItem("bookmarks")) || [];   
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <div className="bookmarks-header" style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', marginTop: '20px' }}>
                <button className="back-button" onClick={()=>navigate('/')} style={{ marginBottom: 0, marginRight: '20px' }}>
                    &larr; Back
                </button>
                <h2 style={{ margin: 0, fontSize: '2rem', color: 'inherit' }}>Your Bookmarks</h2>
            </div>
            
            {article.length === 0 ? (
                <div className="empty-bookmarks">
                    <p>No bookmarks yet. Go explore and save some articles!</p>
                    <button className="category-button active" onClick={() => navigate('/')}>Explore News</button>
                </div>
            ) : (
                <div className="news-list">
                    {article.map((news) => (
                        <NewsCard
                            key={news.url}
                            title={news.title}
                            description={news.description}
                            image={news.image}
                            source={news.source}
                            publishedAt={news.publishedAt}
                            url={news.url}
                            articles={news}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}