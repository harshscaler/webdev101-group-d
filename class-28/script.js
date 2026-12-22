const form = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusElement = document.querySelector("#status");

const weatherSection = document.querySelector("#weather-section");
const locationName = document.querySelector("#location-name");
const currentIcon = document.querySelector("#current-icon");
const currentTemperature = document.querySelector("#current-temperature");
const currentCondition = document.querySelector("#current-condition");

const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");

const forecastGrid = document.querySelector("#forecast-grid");

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

const WEATHER_CODES = {
    0: {
        label: "Clear sky",
        icon: "☀️"
    },
    1: {
        label: "Mainly clear",
        icon: "🌤️"
    },
    2: {
        label: "Partly cloudy",
        icon: "⛅"
    },
    3: {
        label: "Overcast",
        icon: "☁️"
    },
    45: {
        label: "Fog",
        icon: "🌫️"
    },
    48: {
        label: "Depositing rime fog",
        icon: "🌫️"
    },
    51: {
        label: "Light drizzle",
        icon: "🌦️"
    },
    53: {
        label: "Moderate drizzle",
        icon: "🌦️"
    },
    55: {
        label: "Dense drizzle",
        icon: "🌧️"
    },
    61: {
        label: "Slight rain",
        icon: "🌦️"
    },
    63: {
        label: "Moderate rain",
        icon: "🌧️"
    },
    65: {
        label: "Heavy rain",
        icon: "🌧️"
    },
    71: {
        label: "Slight snow",
        icon: "🌨️"
    },
    73: {
        label: "Moderate snow",
        icon: "❄️"
    },
    75: {
        label: "Heavy snow",
        icon: "❄️"
    },
    80: {
        label: "Slight rain showers",
        icon: "🌦️"
    },
    81: {
        label: "Moderate rain showers",
        icon: "🌧️"
    },
    82: {
        label: "Violent rain showers",
        icon: "⛈️"
    },
    95: {
        label: "Thunderstorm",
        icon: "⛈️"
    },
    96: {
        label: "Thunderstorm with hail",
        icon: "⛈️"
    },
    99: {
        label: "Thunderstorm with heavy hail",
        icon: "⛈️"
    }
};

form.addEventListener("submit", handleSearch);

async function handleSearch(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        showStatus("Please enter a city name.");
        return;
    }

    setLoading(true);
    weatherSection.hidden = true;
    showStatus("Loading weather...");

    try {
        const location = await findLocation(city);

        const weatherData = await fetchWeather(
            location.latitude,
            location.longitude
        );

        renderWeather(location, weatherData);

        weatherSection.hidden = false;
        showStatus(`Weather loaded for ${location.name}.`);
    } catch (error) {
        showStatus(error.message);
    } finally {
        setLoading(false);
    }
}

async function findLocation(city) {
    const searchParams = new URLSearchParams({
        name: city,
        count: "1",
        language: "en",
        format: "json"
    });

    const response = await fetch(
        `${GEOCODING_API}?${searchParams}`
    );

    console.log(response);

    if (!response.ok) {
        throw new Error("Could not search for this location.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(`No location found for "${city}".`);
    }

    return data.results[0];
}

async function fetchWeather(latitude, longitude) {
    const searchParams = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),

        current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",

        daily:
            "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",

        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "auto",
        forecast_days: "5"
    });

    const response = await fetch(
        `${WEATHER_API}?${searchParams}`
    );
    
    console.log(response);

    if (!response.ok) {
        throw new Error("Could not fetch weather data.");
    }

    return response.json();
}

function renderWeather(location, weatherData) {
    const current = weatherData.current;
    const currentUnits = weatherData.current_units;

    const currentWeatherInfo =
        WEATHER_CODES[current.weather_code] || {
            label: "Unknown condition",
            icon: "🌡️"
        };

    locationName.textContent = [
        location.name,
        location.country
    ]
        .filter(Boolean)
        .join(", ");

    currentIcon.textContent = currentWeatherInfo.icon;

    currentTemperature.textContent =
        `${Math.round(current.temperature_2m)}${currentUnits.temperature_2m}`;

    currentCondition.textContent = currentWeatherInfo.label;

    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}${currentUnits.apparent_temperature}`;

    humidity.textContent =
        `${current.relative_humidity_2m}${currentUnits.relative_humidity_2m}`;

    windSpeed.textContent =
        `${Math.round(current.wind_speed_10m)} ${currentUnits.wind_speed_10m}`;

    renderForecast(weatherData);
}

function renderForecast(weatherData) {
    const daily = weatherData.daily;
    const dailyUnits = weatherData.daily_units;

    forecastGrid.innerHTML = daily.time
        .map((date, index) => {
            const weatherInfo =
                WEATHER_CODES[daily.weather_code[index]] || {
                    label: "Unknown",
                    icon: "🌡️"
                };

            const maxTemperature = Math.round(
                daily.temperature_2m_max[index]
            );

            const minTemperature = Math.round(
                daily.temperature_2m_min[index]
            );

            const rainProbability =
                daily.precipitation_probability_max[index] ?? 0;

            return `
                <article class="forecast-card">
                    <h4>${formatDate(date, index)}</h4>

                    <div class="forecast-icon">
                        ${weatherInfo.icon}
                    </div>

                    <p class="forecast-condition">
                        ${weatherInfo.label}
                    </p>

                    <p class="forecast-temperature">
                        ${maxTemperature}${dailyUnits.temperature_2m_max}
                        /
                        ${minTemperature}${dailyUnits.temperature_2m_min}
                    </p>

                    <p class="forecast-rain">
                        Rain: ${rainProbability}${dailyUnits.precipitation_probability_max}
                    </p>
                </article>
            `;
        })
        .join("");
}

function formatDate(dateString, index) {
    if (index === 0) {
        return "Today";
    }

    const date = new Date(`${dateString}T12:00:00`);

    return new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short"
    }).format(date);
}

function setLoading(isLoading) {
    searchButton.disabled = isLoading;
    searchButton.textContent = isLoading
        ? "Loading..."
        : "Search";
}

function showStatus(message) {
    statusElement.textContent = message;
}