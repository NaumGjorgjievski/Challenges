const weatherData = [
  { city: "New York", temperature: 16, humidity: 70, windSpeed: 7 },
  { city: "London", temperature: 12, humidity: 80, windSpeed: 5 },
  { city: "Tokyo", temperature: 22, humidity: 60, windSpeed: 4 },
  { city: "Sydney", temperature: 25, humidity: 50, windSpeed: 6 },
  { city: "Paris", temperature: 15, humidity: 65, windSpeed: 5 },
  { city: "Berlin", temperature: 14, humidity: 60, windSpeed: 6 },
  { city: "Moscow", temperature: 5, humidity: 75, windSpeed: 10 },
  { city: "Toronto", temperature: 17, humidity: 55, windSpeed: 8 },
  { city: "Rio de Janeiro", temperature: 26, humidity: 85, windSpeed: 7 },
  { city: "Beijing", temperature: 20, humidity: 40, windSpeed: 3 },
  { city: "Mumbai", temperature: 30, humidity: 70, windSpeed: 5 },
  { city: "Los Angeles", temperature: 19, humidity: 65, windSpeed: 4 },
  { city: "Cape Town", temperature: 18, humidity: 60, windSpeed: 6 },
  { city: "Rome", temperature: 21, humidity: 55, windSpeed: 3 },
  { city: "Bangkok", temperature: 33, humidity: 75, windSpeed: 2 },
  { city: "Istanbul", temperature: 20, humidity: 60, windSpeed: 4 },
  { city: "Lagos", temperature: 29, humidity: 80, windSpeed: 3 },
  { city: "Buenos Aires", temperature: 23, humidity: 70, windSpeed: 5 },
  { city: "Chicago", temperature: 10, humidity: 65, windSpeed: 7 },
  { city: "Shanghai", temperature: 19, humidity: 80, windSpeed: 6 },
];

function fetchWeather(city) {
  return weatherData.find(
    (item) => item.city.toLowerCase() === city.toLowerCase()
  );
}

function displayCurrentWeather(data) {
  const weatherDisplay = document.getElementById("weatherDisplay");

  if (!data) {
    weatherDisplay.innerHTML = "<p class='text-danger'>City not found.</p>";
    return;
  }

  weatherDisplay.innerHTML = `
    <h4>Current Weather for ${data.city}</h4>
    <p>Temperature: ${data.temperature}°C</p>
    <p>Humidity: ${data.humidity}%</p>
    <p>Wind Speed: ${data.windSpeed} km/h</p>
  `;
}

function fetchForecast(city) {
  const current = weatherData.find(
    (item) => item.city.toLowerCase() === city.toLowerCase()
  );

  if (!current) return null;

  const forecast = [];
  for (let i = 1; i <= 5; i++) {
    forecast.push({
      city: current.city,
      day: `Day ${i}`,
      temperature: current.temperature + i,
    });
  }
  return forecast;
}

function displayForecast(data) {
  const container = document.getElementById("forecastDisplay");
  if (!data) {
    container.innerHTML = "<p>No forecast data available</p>";
    return;
  }

  container.innerHTML = `<h3>5-Day Forecast for ${data[0].city}</h3>`;
  data.forEach((day) => {
    container.innerHTML += `<p>${day.day}: Temperature: ${day.temperature}°C</p>`;
  });
}

function searchWeather() {
  const cityName = document.getElementById("cityName").value;

  const cityWeather = fetchWeather(cityName);
  displayCurrentWeather(cityWeather);

  const forecastData = fetchForecast(cityName);
  displayForecast(forecastData);

  saveRecentSearch(cityName);
  displayRecentSearches();
}

function saveRecentSearch(city) {
  let searches = JSON.parse(localStorage.getItem("recentSearches")) || [];

  if (!searches.includes(city)) {
    searches.push(city);
  }

  localStorage.setItem("recentSearches", JSON.stringify(searches));

  displayRecentSearches();
}
function displayRecentSearches() {
  const recentContainer = document.getElementById("recentSearches");
  recentContainer.innerHTML = "";
  recentContainer.className = "list-group";

  let searches = JSON.parse(localStorage.getItem("recentSearches")) || [];

  searches.forEach((city) => {
    const item = document.createElement("button");
    item.textContent = city;
    item.className = "list-group-item list-group-item-action";
    item.onclick = function () {
      document.getElementById("cityName").value = city;
      searchWeather();
    };
    recentContainer.appendChild(item);
  });
}

displayRecentSearches();
