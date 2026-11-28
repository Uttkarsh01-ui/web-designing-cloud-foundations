# Project 6: Weather Information Website

## Project Title and Objective
- **Title:** Weather Information Website
- **Objective:** Build an interactive weather forecasting application that fetches real-time meteorological data for any searched city using the modern asynchronous `fetch()` API and JSON parsing.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript (Fetch API, async/await, DOM)
- **External API:** Open-Meteo Geocoding & Forecast API (Free & keyless to avoid exposing secrets in public git repos)
- **AWS Service:** Amazon S3 (Static Hosting)
- **Repository:** `weather-information-website`

## Main Features
- City search with automatic geocoding to latitude/longitude.
- Displays temperature (°C), conditions (clear, rainy, cloudy), wind speed, and humidity.
- Loading indicator and user-friendly error banners for invalid locations.
- Quick search chips for top metropolitan cities.

## How to Run Locally
Open `index.html` in your browser. Requires an active internet connection to query the live Open-Meteo API.
