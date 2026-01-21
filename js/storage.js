// js/storage.js

const STORAGE_KEY = 'whistledown_last_city';

export function saveLastCity(city) {
    localStorage.setItem(STORAGE_KEY, city);
}

export function getLastCity() {
    return localStorage.getItem(STORAGE_KEY);
}