
export default async function handler(req, res) {

  const apiKey = process.env.GNEWS_API_KEY;

  const { category, keyword } = req.query;

  let url = "";

  if (keyword) {

    url =
      `https://gnews.io/api/v4/search?q=${keyword}&lang=en&max=10&apikey=${apiKey}`;

  } else {

    url =
      `https://gnews.io/api/v4/top-headlines?category=${category || "general"}&lang=en&max=10&apikey=${apiKey}`;

  }

  try {

    const response = await fetch(url);

    const data = await response.json();

    res.status(200).json(data);

  } catch (error) {

    res.status(500).json({
      error: "Failed to fetch news"
    });

  }
}
