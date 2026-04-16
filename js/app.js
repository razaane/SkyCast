const apiKey = "3603d7140e237fac77969564deb1c7c0";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value;
    if (city) {
        getWeatherData(city);
    } else {
        alert("Veuillez saisir une ville !");
    }
});

async function getWeatherData(city) {
    try {
        // 1. Current Weather Call
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        if (weatherData.cod !== 200) {
            alert("Ville non trouvée");
            return;
        }

        // 2. Forecast Call (for the "Next 3 hours" requirement)
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=fr`;
        const forecastRes = await fetch(forecastUrl);
        const forecastData = await forecastRes.json();

        displayWeather(weatherData);
        displayForecast(forecastData);

    } catch (error) {
        console.error("Erreur:", error);
    }
}

function displayWeather(data) {
    const resultDiv = document.getElementById("weather-result");
    resultDiv.classList.remove("hidden");
    
    resultDiv.innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
        <h3 style="font-size: 2.5rem">${Math.round(data.main.temp)}°C</h3>
        <p style="text-transform: capitalize">${data.weather[0].description}</p>
        <div style="display: flex; justify-content: space-around; margin-top: 15px;">
            <span>💧 Humidité: ${data.main.humidity}%</span>
            <span>🌬️ Vent: ${data.wind.speed} m/s</span>
        </div>
    `;
}

function displayForecast(data) {
    const forecastContainer = document.getElementById("forecast-container");
    const forecastList = document.getElementById("forecast-list");
    
    forecastContainer.classList.remove("hidden");
    forecastList.innerHTML = "";

    // We take the first 3 entries (each entry is 3 hours apart)
    for (let i = 0; i < 3; i++) {
        const item = data.list[i];
        const time = new Date(item.dt * 1000).getHours();
        
        forecastList.innerHTML += `
            <div class="forecast-item">
                <p><strong>${time}:00</strong></p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="icon">
                <p>${Math.round(item.main.temp)}°C</p>
            </div>
        `;
    }
}