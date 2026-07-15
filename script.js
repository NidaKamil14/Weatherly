const apiKey = "9d5423bea41931ef1b576f17552c3c2e";

let city = "";

async function getWeather() {

    const apiUrl =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const forecastUrl =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
    alert("City not found!");
    return; }

    const data = await response.json();
    
    const forecastResponse = await fetch(forecastUrl);
    
    const forecastData = await forecastResponse.json();

    const dailyForecast = [];
    const today = new Date().toISOString().split("T")[0];
    
    for (let item of forecastData.list) {

    const date = item.dt_txt.split(" ")[0];

    if (date !== today && !dailyForecast.find(day => day.dt_txt.startsWith(date))) {
        dailyForecast.push(item);
    }

    if (dailyForecast.length === 5) {
        break;
    } }

    const day1 = document.getElementById("day1");
    
    const firstDate = new Date(dailyForecast[0].dt * 1000);
    
    day1.innerText = firstDate.toLocaleDateString("en-US", {
    weekday: "short"  });

    const temp1 = document.getElementById("temp1");
    
    temp1.innerText = `${Math.round(dailyForecast[0].main.temp)}°`;

    const day2 = document.getElementById("day2");
    day2.innerText = new Date(dailyForecast[1].dt * 1000)
    .toLocaleDateString("en-US", { weekday: "short" });
    
    const day3 = document.getElementById("day3");
    day3.innerText = new Date(dailyForecast[2].dt * 1000)
    .toLocaleDateString("en-US", { weekday: "short" });
    
    const day4 = document.getElementById("day4");
    day4.innerText = new Date(dailyForecast[3].dt * 1000)
    .toLocaleDateString("en-US", { weekday: "short" });
    
    const day5 = document.getElementById("day5");
    day5.innerText = new Date(dailyForecast[4].dt * 1000)
    .toLocaleDateString("en-US", { weekday: "short" });

    document.getElementById("temp2").innerText = `${Math.round(dailyForecast[1].main.temp)}°`;

    document.getElementById("temp3").innerText = `${Math.round(dailyForecast[2].main.temp)}°`;

    document.getElementById("temp4").innerText = `${Math.round(dailyForecast[3].main.temp)}°`;

    document.getElementById("temp5").innerText = `${Math.round(dailyForecast[4].main.temp)}°`;

    document.getElementById("icon1").src =
`https://openweathermap.org/img/wn/${dailyForecast[0].weather[0].icon}@2x.png`;

    document.getElementById("icon2").src =
`https://openweathermap.org/img/wn/${dailyForecast[1].weather[0].icon}@2x.png`;

    document.getElementById("icon3").src =
`https://openweathermap.org/img/wn/${dailyForecast[2].weather[0].icon}@2x.png`;

    document.getElementById("icon4").src =
`https://openweathermap.org/img/wn/${dailyForecast[3].weather[0].icon}@2x.png`;

    document.getElementById("icon5").src =
`https://openweathermap.org/img/wn/${dailyForecast[4].weather[0].icon}@2x.png`;

    const temperature = document.getElementById("temperature");
    
    temperature.innerText = `${Math.round(data.main.temp)}°`;

    const weatherCondition = document.getElementById("weatherCondition");
    
    weatherCondition.innerText = data.weather[0].description;

    const cityName = document.getElementById("cityName");
    
    cityName.innerText = data.name;

    const humidity = document.getElementById("humidity");
    
    humidity.innerText = `${data.main.humidity}%`;
    
    const feelsLike = document.getElementById("feelsLike");
    
    feelsLike.innerText = `${Math.round(data.main.feels_like)}°`;
    
    const wind = document.getElementById("wind");
    
    wind.innerText = `${data.wind.speed} m/s`;

    const visibility = document.getElementById("visibility");
    
    visibility.innerText = `${data.visibility / 1000} km`;
    
    const pressure = document.getElementById("pressure");
    
    pressure.innerText = `${data.main.pressure} hPa`;

    const sunrise = document.getElementById("sunrise");

    const sunriseTime = new Date(data.sys.sunrise * 1000);
    
    sunrise.innerText = sunriseTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

const searchBox = document.getElementById("searchBox");

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    if (searchBox.value.trim() === "") {
        alert("Please enter a city name.");
        return;
    }

    city = searchBox.value.trim();

    getWeather();
    searchBox.value = "";

});

searchBox.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        if (searchBox.value.trim() === "") {
            alert("Please enter a city name.");
            return;
        }

        city = searchBox.value.trim();

        getWeather();
        searchBox.value = "";

    }

});
