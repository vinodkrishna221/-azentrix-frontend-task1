import { getMockWeather, mockNewsData, WeatherData, NewsArticle } from "./mockData";

// Session caching helpers
const getCached = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;
  const cached = sessionStorage.getItem(key);
  if (!cached) return null;
  try {
    const parsed = JSON.parse(cached);
    const now = Date.now();
    // Cache TTL is 10 minutes (600,000 ms)
    if (now - parsed.timestamp < 600000) {
      return parsed.data as T;
    }
    // Remove expired item
    sessionStorage.removeItem(key);
  } catch (e) {
    sessionStorage.removeItem(key);
  }
  return null;
};

const setCached = <T>(key: string, data: T): void => {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({
        timestamp: Date.now(),
        data,
      })
    );
  } catch (e) {
    // Session storage full or disabled
  }
};

export interface ApiResponse<T> {
  data: T;
  isMock: boolean;
  error?: string;
}

export const fetchWeather = async (city: string): Promise<ApiResponse<WeatherData>> => {
  const normalizedCity = city.trim().toLowerCase();
  const cacheKey = `weather_${normalizedCity}`;
  
  // Try Cache
  const cached = getCached<WeatherData>(cacheKey);
  if (cached) {
    return { data: cached, isMock: false };
  }

  try {
    let lat = 0;
    let lon = 0;
    let locationName = city;

    if (normalizedCity.startsWith("coords:")) {
      const parts = normalizedCity.replace("coords:", "").split(",");
      lat = parseFloat(parts[0].trim());
      lon = parseFloat(parts[1].trim());
      locationName = "Local Area"; 
    } else {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
      if (!geoRes.ok) throw new Error("Geocoding failed");
      const geoJson = await geoRes.json();
      if (!geoJson.results || geoJson.results.length === 0) {
        throw new Error("City not found");
      }
      lat = geoJson.results[0].latitude;
      lon = geoJson.results[0].longitude;
      locationName = geoJson.results[0].name;
    }

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,visibility&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
    );

    if (!weatherRes.ok) {
      throw new Error("Weather API failed");
    }

    const json = await weatherRes.json();
    const current = json.current;
    const daily = json.daily;
    
    // Map WMO code
    const wmoCode = current.weather_code;
    let condition = "Clear";
    let icon = "Sunny";
    
    if (wmoCode === 0) { condition = "Clear Sky"; icon = "Sunny"; }
    else if (wmoCode >= 1 && wmoCode <= 3) { condition = "Partly Cloudy"; icon = "Cloudy"; }
    else if (wmoCode === 45 || wmoCode === 48) { condition = "Foggy"; icon = "Misty"; }
    else if ((wmoCode >= 51 && wmoCode <= 67) || (wmoCode >= 80 && wmoCode <= 82)) { condition = "Rainy"; icon = "Rainy"; }
    else if ((wmoCode >= 71 && wmoCode <= 77) || (wmoCode >= 85 && wmoCode <= 86)) { condition = "Snowy"; icon = "Snow"; }
    else if (wmoCode >= 95) { condition = "Thunderstorm"; icon = "Stormy"; }

    const getIconFromWmo = (wmo: number) => {
      if (wmo === 0) return "Sunny";
      if (wmo >= 1 && wmo <= 3) return "Cloudy";
      if (wmo === 45 || wmo === 48) return "Misty";
      if ((wmo >= 51 && wmo <= 67) || (wmo >= 80 && wmo <= 82)) return "Rainy";
      if ((wmo >= 71 && wmo <= 77) || (wmo >= 85 && wmo <= 86)) return "Snow";
      if (wmo >= 95) return "Stormy";
      return "Sunny";
    };

    if (current.is_day === 0 && icon === "Sunny") {
      icon = "Night";
    }
    
    const tempMax = daily?.temperature_2m_max?.[0] ?? current.temperature_2m + 4;
    const tempMin = daily?.temperature_2m_min?.[0] ?? current.temperature_2m - 3;

    let forecast: { date: string; max: number; min: number; icon: string }[] = [];
    if (daily && daily.time) {
      forecast = daily.time.slice(0, 7).map((t: string, i: number) => ({
        date: t,
        max: Math.round(daily.temperature_2m_max[i]),
        min: Math.round(daily.temperature_2m_min[i]),
        icon: getIconFromWmo(daily.weather_code[i])
      }));
    }

    const weatherData: WeatherData = {
      city: locationName,
      temp: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      visibility: Math.round(current.visibility / 1000) || 10,
      condition: condition,
      icon: icon,
      tempMax: Math.round(tempMax),
      tempMin: Math.round(tempMin),
      forecast,
    };

    setCached(cacheKey, weatherData);
    return { data: weatherData, isMock: false };
  } catch (error: any) {
    console.error("Weather fetch failed, falling back to mock:", error);
    let errorMsg = "Weather API failed";
    if (error.message === "City not found") errorMsg = "City not found";
    
    const mock = getMockWeather(city);
    return { data: mock, isMock: true, error: errorMsg };
  }
};

export const fetchNews = async (category: string): Promise<ApiResponse<NewsArticle[]>> => {
  const cacheKey = `news_${category.toLowerCase()}`;
  
  // Try Cache
  const cached = getCached<NewsArticle[]>(cacheKey);
  if (cached) {
    return { data: cached, isMock: false };
  }

  let provider = "gnews";
  let apiKey = "";
  if (typeof window !== "undefined") {
    provider = localStorage.getItem("news_provider") || "gnews";
    apiKey = localStorage.getItem("news_api_key") || "";
  }

  if (!apiKey) {
    const mock = mockNewsData[category.toLowerCase()] || mockNewsData.general;
    return {
      data: mock,
      isMock: true,
      error: `No ${provider === "gnews" ? "GNews" : "NewsAPI"} key provided. Running on premium mock headlines.`
    };
  }

  try {
    let url = "";
    if (provider === "gnews") {
      // Map category standard names to GNews values
      let gnewsCat = category.toLowerCase();
      if (gnewsCat === "tech") gnewsCat = "technology";
      url = `https://gnews.io/api/v4/top-headlines?category=${gnewsCat}&lang=en&apikey=${apiKey}`;
    } else {
      // NewsAPI.org
      let newsapiCat = category.toLowerCase();
      if (newsapiCat === "tech") newsapiCat = "technology";
      url = `https://newsapi.org/v2/top-headlines?category=${newsapiCat}&language=en&apiKey=${apiKey}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error("Invalid News API Key or Unauthorized");
      } else {
        throw new Error("News API limit reached or failed");
      }
    }

    const json = await response.json();
    let articles: NewsArticle[] = [];

    if (provider === "gnews") {
      articles = (json.articles || []).map((art: any) => ({
        title: art.title,
        description: art.description || "Click to view full coverage.",
        url: art.url,
        image: art.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600",
        source: art.source?.name || "News Network",
        publishedAt: art.publishedAt,
      }));
    } else {
      // NewsAPI structure
      articles = (json.articles || [])
        .filter((art: any) => art.title !== "[Removed]")
        .map((art: any) => ({
          title: art.title,
          description: art.description || "Read full coverage on publisher site.",
          url: art.url,
          image: art.urlToImage || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600",
          source: art.source?.name || "World Press",
          publishedAt: art.publishedAt,
        }));
    }

    if (articles.length === 0) {
      throw new Error("No articles returned");
    }

    setCached(cacheKey, articles);
    return { data: articles, isMock: false };
  } catch (error: any) {
    console.error("News API fetch failed, falling back to mock:", error);
    const mock = mockNewsData[category.toLowerCase()] || mockNewsData.general;
    return {
      data: mock,
      isMock: true,
      error: error.message || "News rate limit reached. Displaying editorial backups."
    };
  }
};

// Map OpenWeatherMap description to our custom HSL icons
const mapWeatherIcon = (main: string, iconCode: string): string => {
  const isNight = iconCode.includes("n");
  const mainLower = main.toLowerCase();
  
  if (isNight && (mainLower === "clear" || mainLower === "sunny")) {
    return "Night";
  }
  if (mainLower === "clear") return "Sunny";
  if (mainLower.includes("cloud")) return "Cloudy";
  if (mainLower.includes("rain") || mainLower.includes("drizzle")) return "Rainy";
  if (mainLower.includes("thunder") || mainLower.includes("storm")) return "Stormy";
  if (mainLower.includes("snow")) return "Snow";
  if (mainLower.includes("mist") || mainLower.includes("fog") || mainLower.includes("haze")) return "Misty";
  
  return "Sunny";
};
