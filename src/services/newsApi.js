
export const fetchNews = async (cat, keyword) => {

  let api = "/api/news";

  if (keyword) {
    api = `/api/news?keyword=${keyword}`;
  } else if (cat) {
    api = `/api/news?category=${cat}`;
  }

  const response = await fetch(api);

  const data = await response.json();

  return data.articles ? data.articles : [];
};