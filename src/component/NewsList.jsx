
import NewsCard from "./NewsCard";

function NewsList({ articles, bookmarkedUrls = [] }) {
  return (
    <div className="news-list">
      {articles.map((news) => (
        <NewsCard
          id={news.id}
          key={news.url || news.id}
          title={news.title}
          description={news.description}
          image={news.image}
          source={news.source}
          publishedAt={news.publishedAt}
          url={news.url}
          articles={news}
          isPreBookmarked={bookmarkedUrls.includes(news.url)}
          isBookmarkPage={false}
        />
      ))}
    </div>
  );
}

export default NewsList;

