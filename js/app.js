// js/app.js
import { fetchCurrentWeather, fetchForecast } from './api.js';
import { saveLastCity, getLastCity } from './storage.js';

// DOM Elements
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const errorMsg = document.getElementById('error-msg');
const currentWeatherSection = document.getElementById('current-weather');
const forecastSection = document.getElementById('forecast-section');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) handleSearch(city);
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) handleSearch(city);
    }
});

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    const lastCity = getLastCity();
    if (lastCity) {
        handleSearch(lastCity);
    }
});

// Main Logic
async function handleSearch(city) {
    // Show loading state (optional polish)
    searchBtn.textContent = "Inquiring...";
    errorMsg.classList.add('hidden');

    try {
        // 1. Fetch Data
        const weatherData = await fetchCurrentWeather(city);
        const forecastData = await fetchForecast(city);

        // 2. Update UI
        updateCurrentWeather(weatherData);
        updateForecast(forecastData);

        // 3. Save to Storage
        saveLastCity(city);
        
        // 4. Show Sections
        currentWeatherSection.classList.remove('hidden');
        forecastSection.classList.remove('hidden');

    } catch (error) {
        errorMsg.classList.remove('hidden');
        currentWeatherSection.classList.add('hidden');
        forecastSection.classList.add('hidden');
    } finally {
        searchBtn.textContent = "Inquire";
        cityInput.value = '';
    }
}

function updateCurrentWeather(data) {
    document.getElementById('city-name').textContent = data.name;
    
    // Format Date nicely
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', dateOptions);

    document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('wind').textContent = `${data.wind.speed} m/s`;
    
    // Icon
    const iconCode = data.weather[0].icon;
    document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function updateForecast(data) {
    const grid = document.getElementById('forecast-grid');
    grid.innerHTML = ''; // Clear previous

    // The API returns data every 3 hours. We want 1 per day.
    // We filter for entries at 12:00 PM (Noon).
    const dailyData = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));

    // Take first 5 days
    dailyData.slice(0, 5).forEach(day => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const icon = day.weather[0].icon;
        const temp = Math.round(day.main.temp);

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="icon" width="40">
            <div class="forecast-temp">${temp}°C</div>
        `;
        grid.appendChild(card);
    });
}