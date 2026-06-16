// Replace this with your own OpenWeatherMap API key
const API_KEY = "fd2b5e00c34cfb0ee5b16f119bee275b"; 

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMessage = document.getElementById("errorMessage");

const locationEl = document.getElementById("location");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("icon");

// Get weather by city name
async function getWeatherByCity(city) {
  try {
    // Added ,IN for Indian cities + encoding fix
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},IN&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  }
}

// Get weather by coordinates (auto-detect)
function getWeatherByLocation(lat, lon) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
    .then(res => {
      if (!res.ok) throw new Error("Unable to fetch weather");
      return res.json();
    })
    .then(data => displayWeather(data))
    .catch(err => showError(err.message));
}

// Display weather info
function displayWeather(data) {
  const { name } = data;
  const { icon, description } = data.weather[0];
  const { temp, humidity } = data.main;
  const { speed } = data.wind;

  locationEl.textContent = name;
  descriptionEl.textContent = description.charAt(0).toUpperCase() + description.slice(1);
  temperatureEl.textContent = `${temp.toFixed(1)}°C`;
  humidityEl.textContent = humidity;
  windEl.textContent = speed;
  iconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  weatherInfo.classList.remove("hidden");
  errorMessage.textContent = "";
}

// Show error message
function showError(message) {
  errorMessage.textContent = message;
  weatherInfo.classList.add("hidden");
}

// Search button click event
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeatherByCity(city);
    cityInput.value = "";
  } else { 
    showError("Please enter a city name");
  }
});

// Enter key support
cityInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});

// Auto-detect location on load
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        getWeatherByLocation(latitude, longitude);
      },
      () => {
        showError("Unable to access location. Please search manually.");
      }
    );
  } else {
    showError("Geolocation not supported by this browser.");
  }
});
