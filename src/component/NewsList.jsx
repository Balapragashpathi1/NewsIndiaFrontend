
import NewsCard from "./NewsCard";

function NewsList({ articles }) {
  return (
    <div className="news-list">
      {articles.map((news) => (
        <NewsCard
          key={news.id}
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
  );
}

export default NewsList;

