// Weather Information API Script
// Uses open public Open-Meteo API (No private API keys needed)
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingMsg = document.getElementById('loadingMsg');
const errorMsg = document.getElementById('errorMsg');
const weatherCard = document.getElementById('weatherCard');

function decodeWmoCode(code) {
    if (code === 0) return 'Clear sky';
    if (code === 1 || code === 2 || code === 3) return 'Mainly clear / Partly cloudy';
    if (code >= 45 && code <= 48) return 'Foggy';
    if (code >= 51 && code <= 55) return 'Drizzle';
    if (code >= 61 && code <= 65) return 'Rainy';
    if (code >= 71 && code <= 77) return 'Snow';
    if (code >= 80 && code <= 82) return 'Rain showers';
    if (code >= 95) return 'Thunderstorm';
    return 'Cloudy';
}

async function fetchWeather(city) {
    if (!city.trim()) {
        showError('Please enter a city name.');
        return;
    }

    loadingMsg.style.display = 'block';
    errorMsg.style.display = 'none';
    weatherCard.style.display = 'none';

    try {
        // Step 1: Geocode city name to lat & lon
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError(`City "${city}" not found. Please check spelling.`);
            loadingMsg.style.display = 'none';
            return;
        }

        const location = geoData.results[0];
        const lat = location.latitude;
        const lon = location.longitude;
        const resolvedName = location.name;
        const country = location.country || '';

        // Step 2: Fetch current weather for lat/lon
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;

        document.getElementById('cityName').textContent = resolvedName;
        document.getElementById('countryName').textContent = country ? country : 'Global';
        document.getElementById('tempValue').textContent = Math.round(current.temperature_2m);
        document.getElementById('weatherCondition').textContent = decodeWmoCode(current.weather_code);
        document.getElementById('windSpeed').textContent = `${current.wind_speed_10m} km/h`;
        document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
        document.getElementById('windDir').textContent = `${current.wind_direction_10m}°`;

        loadingMsg.style.display = 'none';
        weatherCard.style.display = 'block';

    } catch (err) {
        console.error(err);
        showError('Failed to fetch weather data. Please check your internet connection.');
        loadingMsg.style.display = 'none';
    }
}

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.style.display = 'block';
}

searchBtn.addEventListener('click', function() {
    fetchWeather(cityInput.value);
});

cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        fetchWeather(cityInput.value);
    }
});

window.quickSearch = function(cityName) {
    cityInput.value = cityName;
    fetchWeather(cityName);
};

// Default search on load
fetchWeather('Delhi');
