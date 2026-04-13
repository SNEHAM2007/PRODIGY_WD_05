const apiKey = "7450a66776b2825afd456ba2cf4efec2"; // Replace with your API key

// Fetch weather by city
function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(error => console.log(error));
}

// Fetch weather using user's location
function getWeatherByLocation() {
    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
            .then(response => response.json())
            .then(data => displayWeather(data));
    });
}

function displayWeather(data) {
    const result = document.getElementById("weatherResult");

    if (data.cod !== 200) {
        result.innerHTML = "<p>❌ City not found</p>";
        return;
    }

    result.innerHTML = `
        <h2>${data.name}</h2>
        <div class="temp">${data.main.temp}°C</div>
        <p>${data.weather[0].main}</p>

        <div class="details">
            <div>💧 ${data.main.humidity}%</div>
            <div>🌬 ${data.wind.speed} m/s</div>
        </div>
    `;
}