const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

export const fetchNews =async (cat,keyword) => {
  let api;
if(keyword){
   api=`https://corsproxy.io/?https://gnews.io/api/v4/search?q=${keyword}&lang=en&max=10&apikey=${API_KEY}`;
}else{
  api=`https://corsproxy.io/?https://gnews.io/api/v4/top-headlines?category=${cat}&lang=en&max=10&apikey=${API_KEY}`;
}const response = await fetch(
api
);
const data = await response.json();
return (data.articles)?data.articles:[];
};