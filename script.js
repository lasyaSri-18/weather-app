const apiKey = "605d0a51e0715ebb8adbc5d95f1561a3";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const weatherResult =
        document.getElementById("weatherResult");

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod != 200) {

            weatherResult.innerHTML =
                "<h3>City Not Found</h3>";

            return;
        }

        changeBackground(data.weather[0].main);

        saveSearch(data.name);

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <h3>${Math.round(data.main.temp)} °C</h3>

            <p>${data.weather[0].description}</p>

            <p>💧 Humidity: ${data.main.humidity}%</p>

            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>

            <p>🌅 Sunrise: ${formatTime(data.sys.sunrise)}</p>

            <p>🌇 Sunset: ${formatTime(data.sys.sunset)}</p>

            <p><strong>${getSuggestion(data.weather[0].main)}</strong></p>
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<h3>Something went wrong</h3>";

        console.log(error);
    }
}

document.getElementById("cityInput")
    .addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            getWeather();
        }

    });

function getLocationWeather() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            showPosition,
            function () {
                alert("Location access denied");
            }
        );

    } else {

        alert("Geolocation not supported");
    }
}

async function showPosition(position) {

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    const weatherResult =
        document.getElementById("weatherResult");

    const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        changeBackground(data.weather[0].main);

        saveSearch(data.name);

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <h3>${Math.round(data.main.temp)} °C</h3>

            <p>${data.weather[0].description}</p>

            <p>💧 Humidity: ${data.main.humidity}%</p>

            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>

            <p>🌅 Sunrise: ${formatTime(data.sys.sunrise)}</p>

            <p>🌇 Sunset: ${formatTime(data.sys.sunset)}</p>

            <p><strong>${getSuggestion(data.weather[0].main)}</strong></p>
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<h3>Unable to get location weather</h3>";

        console.log(error);
    }
}

function changeBackground(weather) {

    if (weather === "Clear") {

        document.body.style.background =
            "linear-gradient(to right,#56ccf2,#2f80ed)";

    }

    else if (weather === "Clouds") {

        document.body.style.background =
            "linear-gradient(to right,#bdc3c7,#2c3e50)";

    }

    else if (weather === "Rain") {

        document.body.style.background =
            "linear-gradient(to right,#4b79a1,#283e51)";

    }

    else if (weather === "Thunderstorm") {

        document.body.style.background =
            "linear-gradient(to right,#232526,#414345)";

    }

    else {

        document.body.style.background =
            "linear-gradient(to right,#4facfe,#00f2fe)";
    }
}

function getSuggestion(weather) {

    if (weather === "Clear") {
        return "☀️ UV is high. Stay hydrated.";
    }

    else if (weather === "Clouds") {
        return "☁️ Pleasant weather for outdoor activities.";
    }

    else if (weather === "Rain") {
        return "🌧️ Carry an umbrella before leaving.";
    }

    else if (weather === "Thunderstorm") {
        return "⛈️ Avoid outdoor travel if possible.";
    }

    else if (weather === "Haze") {
        return "😷 Air quality may be lower today.";
    }

    else {
        return "🌤️ Have a great day.";
    }
}

function saveSearch(city) {

    let searches =
        JSON.parse(localStorage.getItem("searches")) || [];

    if (!searches.includes(city)) {

        searches.unshift(city);

        if (searches.length > 5) {
            searches.pop();
        }

        localStorage.setItem(
            "searches",
            JSON.stringify(searches)
        );
    }

    displayHistory();
}

function displayHistory() {

    const historyList =
        document.getElementById("historyList");

    historyList.innerHTML = "";

    let searches =
        JSON.parse(localStorage.getItem("searches")) || [];

    searches.forEach(function (city, index) {

        const li =
            document.createElement("li");

        li.innerHTML = `
            <span>${city}</span>
            <button class="delete-btn">❌</button>
        `;

        li.querySelector("span").onclick = function () {

            document.getElementById("cityInput").value = city;

            getWeather();
        };

        li.querySelector(".delete-btn").onclick = function (event) {

            event.stopPropagation();

            searches.splice(index, 1);

            localStorage.setItem(
                "searches",
                JSON.stringify(searches)
            );

            displayHistory();
        };

        historyList.appendChild(li);
    });
}

function formatTime(timestamp) {

    const date = new Date(timestamp * 1000);

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

displayHistory();