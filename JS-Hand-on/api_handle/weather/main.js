document.addEventListener("DOMContentLoaded", () => {
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperaturDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message")
    const API_KEY = "5d400c124d9be52624edbb598275e2fe";

    getWeatherBtn.addEventListener("click", async () => {
        const city = cityInput.value.trim();
        if (!city) return;

        // 1. the server may throw some errors
        // 2. server/database is always in another continent

        try {
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData)
        } catch (error) {
            errorMessageDisplay();
        }
        cityInput.value = "";
    })

    function errorMessageDisplay() {
        weatherInfo.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }

    async function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("data nout found");
        }

        const data = await response.json();
        return data;
    }

    function displayWeatherData(data) {
        const { name, main, weather } = data;
        cityNameDisplay.textContent = `City: ${name}`;
        temperaturDisplay.textContent = `Temperature: ${main.temp}`;
        descriptionDisplay.textContent = `Description: ${weather[0].description}`;
        weatherInfo.classList.remove('hidden');
        errorMessage.classList.add("hidden")
    }
})