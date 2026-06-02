export interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number; // in km/h or m/s
  visibility: number; // in km
  condition: string;
  icon: string; // Sunny, Cloudy, Rainy, Stormy, Snow, Misty, Night
  tempMax: number;
  tempMin: number;
  forecast?: { date: string; max: number; min: number; icon: string }[];
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  image: string;
  source: string;
  publishedAt: string;
}

export const mockWeatherCities: Record<string, WeatherData> = {
  paris: {
    city: "Paris",
    temp: 22,
    feelsLike: 21,
    humidity: 58,
    windSpeed: 12,
    visibility: 10,
    condition: "Partly Cloudy",
    icon: "Cloudy",
    tempMax: 24,
    tempMin: 18,
  },
  tokyo: {
    city: "Tokyo",
    temp: 26,
    feelsLike: 27,
    humidity: 72,
    windSpeed: 8,
    visibility: 9,
    condition: "Sunny and Warm",
    icon: "Sunny",
    tempMax: 29,
    tempMin: 22,
  },
  london: {
    city: "London",
    temp: 16,
    feelsLike: 15,
    humidity: 82,
    windSpeed: 18,
    visibility: 8,
    condition: "Light Rain showers",
    icon: "Rainy",
    tempMax: 18,
    tempMin: 13,
  },
  "new york": {
    city: "New York",
    temp: 24,
    feelsLike: 24,
    humidity: 60,
    windSpeed: 14,
    visibility: 10,
    condition: "Clear and Bright",
    icon: "Sunny",
    tempMax: 27,
    tempMin: 19,
  },
  sydney: {
    city: "Sydney",
    temp: 19,
    feelsLike: 19,
    humidity: 64,
    windSpeed: 22,
    visibility: 10,
    condition: "Gentle Breeze, Clear",
    icon: "Sunny",
    tempMax: 22,
    tempMin: 15,
  },
  cairo: {
    city: "Cairo",
    temp: 34,
    feelsLike: 33,
    humidity: 32,
    windSpeed: 10,
    visibility: 10,
    condition: "Sunny and Dry",
    icon: "Sunny",
    tempMax: 37,
    tempMin: 28,
  },
  reykjavik: {
    city: "Reykjavik",
    temp: 4,
    feelsLike: 1,
    humidity: 88,
    windSpeed: 26,
    visibility: 7,
    condition: "Scattered Snow flurries",
    icon: "Snow",
    tempMax: 6,
    tempMin: 2,
  },
  mumbai: {
    city: "Mumbai",
    temp: 29,
    feelsLike: 34,
    humidity: 89,
    windSpeed: 15,
    visibility: 6,
    condition: "Heavy Thunderstorm",
    icon: "Stormy",
    tempMax: 31,
    tempMin: 27,
  },
  seattle: {
    city: "Seattle",
    temp: 14,
    feelsLike: 13,
    humidity: 91,
    windSpeed: 6,
    visibility: 4,
    condition: "Dense Fog",
    icon: "Misty",
    tempMax: 16,
    tempMin: 11,
  }
};

export const getMockWeather = (cityQuery: string): WeatherData => {
  const query = cityQuery.toLowerCase().trim();
  if (mockWeatherCities[query]) {
    return { ...mockWeatherCities[query] };
  }

  // Generate random plausible weather if city not pre-saved, to avoid harsh error states
  const randomTemps = [15, 21, 28, 12, 32, 5];
  const conditions = ["Clear Sky", "Overcast Clouds", "Passing Showers", "Dense Fog", "Light Snow", "Breezy & Warm"];
  const icons = ["Sunny", "Cloudy", "Rainy", "Misty", "Snow", "Sunny"];
  
  const hash = query.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const temp = randomTemps[hash % randomTemps.length];
  const condIdx = hash % conditions.length;
  
  // Format city name to title case
  const formattedCity = cityQuery.startsWith("coords:")
    ? "Local Area"
    : cityQuery
        .split(" ")
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

  const forecast = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      date: d.toISOString().split("T")[0],
      max: temp + 2 + (Math.random() * 4),
      min: temp - 3 - (Math.random() * 2),
      icon: icons[(condIdx + i) % icons.length]
    };
  });

  return {
    city: formattedCity,
    temp: temp,
    feelsLike: temp + (hash % 3 - 1),
    humidity: 40 + (hash % 50),
    windSpeed: 5 + (hash % 20),
    visibility: 5 + (hash % 6),
    condition: conditions[condIdx],
    icon: icons[condIdx],
    tempMax: temp + 3,
    tempMin: temp - 3,
    forecast,
  };
};

export const mockNewsData: Record<string, NewsArticle[]> = {
  general: [
    {
      title: "The Architecture of Tomorrow: Building Cities for the Next Century",
      description: "How leading urban planners are shifting away from concrete jungles towards carbon-negative, biodiverse vertical ecosystems.",
      url: "https://example.com/architecture-tomorrow",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
      source: "Chronicle Editorial",
      publishedAt: "2026-06-02T10:00:00Z",
    },
    {
      title: "Deep Ocean Sanctuary Declared in the South Pacific",
      description: "A coalition of international nations signs a historic treaty protecting over 2 million square kilometers of uncharted marine abyssal plains.",
      url: "https://example.com/ocean-sanctuary",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
      source: "Global Horizon",
      publishedAt: "2026-06-02T08:30:00Z",
    },
    {
      title: "The Silent Revival of Analog Spaces",
      description: "In an era of hyper-connected virtual worlds, physical vinyl cafés, quiet libraries, and letter-writing clubs are experiencing an unprecedented global surge.",
      url: "https://example.com/analog-spaces",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600",
      source: "The Zeitgeist",
      publishedAt: "2026-06-01T15:45:00Z",
    }
  ],
  tech: [
    {
      title: "Quantum Computation Moves Beyond Cryogenics",
      description: "Physicists demonstrate the first stable room-temperature quantum processor using optical-lattice diamond vacancy nodes.",
      url: "https://example.com/quantum-computation",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600",
      source: "Synthetics Quarterly",
      publishedAt: "2026-06-02T11:15:00Z",
    },
    {
      title: "Decentralized Personal AI Networks Are Replacing the Cloud",
      description: "How localized, highly encrypted edge models running entirely on phone neural engines are redefining user data privacy.",
      url: "https://example.com/personal-ai",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
      source: "Wired Future",
      publishedAt: "2026-06-02T07:00:00Z",
    },
    {
      title: "The Rise of Neuromorphic Interfaces",
      description: "Unveiling the ultra-low power silicon chips inspired directly by the human visual cortex, built to run next-generation mixed reality glasses.",
      url: "https://example.com/neuromorphic-chips",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
      source: "Silicon Codex",
      publishedAt: "2026-06-01T18:20:00Z",
    }
  ],
  business: [
    {
      title: "The Circular Economy Reaches Critical Mass",
      description: "Global manufacturing giants pledge to adopt closed-loop supply chains as raw resource extraction costs hit historic highs.",
      url: "https://example.com/circular-economy",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600",
      source: "Apex Journal",
      publishedAt: "2026-06-02T09:45:00Z",
    },
    {
      title: "Luxury Brands Shift Entirely to On-Demand Crafting Models",
      description: "To combat excess inventory and ecological footprints, high-fashion houses are ditching seasonal retail runs for customized 3D weaving.",
      url: "https://example.com/luxury-on-demand",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
      source: "Editorial Vogue",
      publishedAt: "2026-06-02T05:30:00Z",
    },
    {
      title: "Micro-Sovereign Wealth Funds: The New Investment Paradigm",
      description: "How small-scale decentralized communities are pooling assets to build community-owned solar fields, bypassing traditional VC structures.",
      url: "https://example.com/sovereign-wealth",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600",
      source: "The Ledger",
      publishedAt: "2026-06-01T14:10:00Z",
    }
  ],
  science: [
    {
      title: "James Webb Telescope Discovers Atmospheres on Trappist-1 Outer Planets",
      description: "Spectrographic analysis reveals high concentrations of heavy carbon-bearing molecules and water vapor in the habitable zones of nearby red dwarfs.",
      url: "https://example.com/trappist-atmospheres",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
      source: "Cosmos & Time",
      publishedAt: "2026-06-02T10:30:00Z",
    },
    {
      title: "Biologists Synthesize First Enzymatic Plastic Digester for Deep Soils",
      description: "A newly engineered molecular catalyst successfully breaks down synthetic microplastics in deep agricultural soils in under 48 hours.",
      url: "https://example.com/enzyme-plastic",
      image: "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=600",
      source: "Nature Tomorrow",
      publishedAt: "2026-06-02T06:15:00Z",
    },
    {
      title: "The Physics of Bioluminescent Mushrooms Explained",
      description: "New models show how fungi channel high-efficiency chemical energy conversion into green luminescence to attract nocturnal seed-dispersing beetles.",
      url: "https://example.com/bioluminescence",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600",
      source: "Aegis Science",
      publishedAt: "2026-06-01T20:00:00Z",
    }
  ],
  health: [
    {
      title: "Epigenetic Rejuvenation Therapy Shows Breakthrough Success",
      description: "Clinical trials targeting specific Yamanaka factors in liver tissue reveal significant biological age reversal without cellular dedifferentiation.",
      url: "https://example.com/epigenetics-rejuvenation",
      image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600",
      source: "BioMedicine Journal",
      publishedAt: "2026-06-02T08:00:00Z",
    },
    {
      title: "Circadian Light Tuning Cuts Hospital Recovery Times by 30%",
      description: "A multi-year study reveals how dynamic spectrally shifted LED panels that mimic organic sunrise/sunset improve clinical recovery markers.",
      url: "https://example.com/circadian-recovery",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600",
      source: "Pulse Clinical",
      publishedAt: "2026-06-02T04:45:00Z",
    },
    {
      title: "The Neurobiology of Forest Bathing",
      description: "Neurologists map the exact sensory pathways trigger by pine aerosols (phytoncides) that lower systemic cortisol and optimize heart-rate variability.",
      url: "https://example.com/forest-bathing",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=600",
      source: "Elysium Health",
      publishedAt: "2026-06-01T12:30:00Z",
    }
  ],
  sports: [
    {
      title: "The High-Tech Decathlon: AI Coaches Redefining Athletics",
      description: "How real-time biomechanical analysis models are predicting structural joint load spikes to completely eliminate training injuries.",
      url: "https://example.com/tech-athletics",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600",
      source: "Athletica",
      publishedAt: "2026-06-02T09:10:00Z",
    },
    {
      title: "Eco-Adventure Racing: The World's Hardest Eco-Marathon",
      description: "Over 200 elite athletes traverse the Patagonian wilderness under strict 'leave-no-trace' survival configurations in record-breaking speeds.",
      url: "https://example.com/eco-adventure",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600",
      source: "Terra Sports",
      publishedAt: "2026-06-02T06:00:00Z",
    },
    {
      title: "The Rise of Next-Gen Silent Sailing Races",
      description: "Unveiling the lightweight carbon hydrofoil sailboats powered strictly by rigid solar-wing sails hitting speeds of 50 knots.",
      url: "https://example.com/hydrofoil-sailing",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      source: "Nautical Speed",
      publishedAt: "2026-06-01T16:00:00Z",
    }
  ],
};
