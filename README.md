# Lady Whistledown's Weather Society

**Theme:** Bridgerton / Regency Era
**Stack:** HTML5, CSS3, JavaScript (ES6 Modules)
**API:** OpenWeatherMap

## Project Overview
This project is an advanced JavaScript application that fetches real-time weather data and displays it using a "Bridgerton" themed interface. It demonstrates the use of **Async/Await** for handling APIs, **ES6 Modules** for code organization, and **LocalStorage** for persistence.

## Features
1.  **API Integration:** Fetches current weather and 5-day forecast asynchronously.
2.  **Persistent Storage:** Remembers the last "township" (city) inquired about using LocalStorage.
3.  **Error Handling:** Displays a "Scandal!" message if the city is not found.
4.  **Data Manipulation:** Filters the API's 3-hour forecast list to display only one reading per day (Noon).

## Setup Instructions
1.  **Get API Key:** Sign up at [OpenWeatherMap](https://openweathermap.org/) and generate a free API Key.
2.  **Configure:** Open `js/api.js` and replace `'YOUR_API_KEY_HERE'` with your key.
3.  **Run:** Open `index.html` in a browser. *Note: Because this uses JS Modules, you may need to run this on a Live Server (VS Code Extension) rather than just double-clicking the file.*

## Testing Evidence
* **Search:** Typing "Paris" and pressing Enter updates the UI with Paris weather.
* **Persistence:** Refreshing the page automatically reloads "Paris" weather.
* **Error:** Typing "Narnia" triggers the error message.