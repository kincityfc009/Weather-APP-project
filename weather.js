const apiKey = "bf8c5afcc178088db554e7514dcf7036";
const weatherInfo = document.getElementById("weather-info");
const cityNameDisplay = document.getElementById("city-name");
const temperatureDisplay = document.getElementById("temperature");
const descriptionDisplay = document.getElementById("description");
const errorMessage = document.getElementById("error-message");
const loader = document.getElementById("loader");
const icon = document.getElementById("icon");

async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    errorMessage.textContent = "Please enter a city name!";
    errorMessage.classList.remove("hidden");
    return;
  }

  weatherInfo.classList.add("hidden");
  errorMessage.classList.add("hidden");
  loader.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    loader.classList.add("hidden");

    if (data.cod !== 200) {
      errorMessage.textContent = "City not found. Try again!";
      errorMessage.classList.remove("hidden");
      return;
    }

    displayWeatherData(data);

  } catch (error) {
    loader.classList.add("hidden");
    errorMessage.textContent = "Error fetching data. Try again!";
    errorMessage.classList.remove("hidden");
  }
}

function displayWeatherData(data) {
  const { name, main, weather } = data;

  cityNameDisplay.textContent = name;
  temperatureDisplay.textContent = `Temperature: ${main.temp}°C`;
  descriptionDisplay.textContent = `Weather: ${weather[0].description}`;

  
  icon.innerHTML = "";
  const condition = weather[0].main;

  if (condition === "Clear") {
    icon.innerHTML = '<div class="sun">☀️</div>';
  } else if (condition === "Clouds") {
    icon.innerHTML = '<div class="cloud">☁️</div>';
  } else if (condition === "Rain") {
    icon.innerHTML = '<div class="rain"></div>';
  } else {
    icon.innerHTML = '🌍';
  }

  weatherInfo.classList.remove("hidden");
}
