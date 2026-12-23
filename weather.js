const API_KEY = "693bc5a8de2fc0f5e16621e8fbd789a3";
const searchbox = document.querySelector(".searchbox");
const magnglass = document.querySelector(".searchicon");
const cityname = document.querySelector(".cityname");
const temp = document.querySelector(".temperature");
const descrip = document.querySelector(".description");
const details = document.querySelector(".details");
const forecast = document.querySelector("#forecast5");
const error = document.querySelector(".error");
const currentweather = document.querySelector(".currentweather");
const forecastSection = document.querySelector(".forecast");
magnglass.addEventListener("click", () => {
  getWeather(searchbox.value);
});

searchbox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather(searchbox.value);
  }
});

async function getWeather(city) {
  city = city.trim();

  error.style.display = "none";
  error.textContent = "";

  if (!city) {
    error.textContent = "Please enter a city!";
    error.style.display = "block";
    return;
  }

  try {
    const urlCurrent = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const resCurrent = await fetch(urlCurrent);
    const dataCurrent = await resCurrent.json();

    if (!resCurrent.ok) {
      throw new Error(
        dataCurrent.message === "city not found"
          ? "City not found! Please enter a valid city."
          : dataCurrent.message || "Unable to fetch weather data."
      );
    }

    cityname.textContent = dataCurrent.name;
    temp.textContent = `${Math.round(dataCurrent.main.temp)}°C 🌡`;
    descrip.textContent = dataCurrent.weather[0].description;
    currentweather.style.display = "flex";
    forecastSection.style.display = "block";
    details.innerHTML = `Humidity: ${dataCurrent.main.humidity}% 💧 | Wind: ${dataCurrent.wind.speed} km/h 🌬`;

    const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const resForecast = await fetch(urlForecast);

    if (!resForecast.ok) {
      throw new Error("Unable to fetch forecast data.");
    }

    const dataForecast = await resForecast.json();

    showForecast(dataForecast);

  } catch (err) {
    cityname.textContent = "";
    temp.textContent = "";
    descrip.textContent = "";
    details.textContent = "";
    forecast.innerHTML = "";
    currentweather.style.display = "none";
    forecastSection.style.display = "none";
    error.textContent = err.message;
    error.style.display = "block";
  }
}

function showForecast(data) {
  if (!data.list || data.cod !== "200") {
    const msg = document.createElement("p");
    msg.textContent = "No forecast available for this city.";
    forecast.appendChild(msg);
    return;
  }
  forecast.innerHTML = "";
  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
<h4>${new Date(day.dt_txt).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })}</h4>

  <img src="https://openweathermap.org/img/wn/${ 
    day.weather[0].icon
  }.png" alt="">
  <h4>${Math.round(day.main.temp)}°C</h4>
  <p>${day.weather[0].description}</p>
`;

    forecast.appendChild(card);
  }
}
