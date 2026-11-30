export default async (request) => {
  try {
    const API_KEY = process.env.NEWS_API_KEY;

    const url = new URL(request.url);

    const country = url.searchParams.get("country") || "in";
    const category = url.searchParams.get("category") || "general";

    const newsUrl = new URL(
      "https://newsapi.org/v2/top-headlines"
    );

    newsUrl.searchParams.set("country", country);
    newsUrl.searchParams.set("category", category);

    const response = await fetch(newsUrl, {
      headers: {
        "X-Api-Key": API_KEY
      }
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status
    });

  } catch (error) {
    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
};