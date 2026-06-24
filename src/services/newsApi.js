import axios from "axios";

export const fetchNews = async (cat, keyword) => {
  const api = keyword
    ? `http://localhost:8080/api/news/search?keyword=${keyword}`
    : `http://localhost:8080/api/news?cat=${cat || "general"}`;

  try {
    const response = await axios.get(api);
    const data = response.data;
    
    if (data && data.error) {
      throw new Error(data.error);
    }
    
    return data.articles ? data.articles : (Array.isArray(data) ? data : []);
    
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || error.response.data.errors?.[0] || `Server Error: ${error.response.status}`,
        { cause: error }
      );
    } else if (error.request) {
      throw new Error("Cannot connect to server. Please check if Spring Boot is running.", { cause: error });
    } else {
      throw new Error(error.message, { cause: error });
    }
  }
};
