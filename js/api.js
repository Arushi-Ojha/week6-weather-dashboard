// js/api.js

const API_KEY = 'e713bc5f8e1a8bd8842ee610624637cd'; // <--- PASTE YOUR OPENWEATHERMAP KEY HERE
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetches current weather data for a city
 */
export async function fetchCurrentWeather(city) {
    try {
        const response = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
        
        if (!response.ok) throw new Error('Location not found');
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Scandal in fetching current weather:", error);
        throw error;
    }
}

/**
 * Fetches 5-day forecast data
 */
export async function fetchForecast(city) {
    try {
        const response = await fetch(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`);
        
        if (!response.ok) throw new Error('Forecast not available');
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Scandal in fetching forecast:", error);
        throw error;
    }
}