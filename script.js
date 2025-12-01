const apiKey = "3d89133d7a5e8a3bd812d7caa2ec81ab"; // <-- apna API key yaha

document.getElementById("date").innerText = new Date().toDateString();

function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (!city) return alert("Enter a city name");

    // MAIN CURRENT WEATHER
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            document.getElementById("temperature").innerText = `${data.main.temp}°C`;
            document.getElementById("condition").innerText = data.weather[0].description;

            let iconName = getIcon(data.weather[0].main);
            document.getElementById("mainIcon").src = `icons/${iconName}`;
        });

    // 3-DAY FORECAST
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => showForecast(data));
}

function showForecast(data) {

    let days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    for (let i = 0; i < 3; i++) {
        let index = i * 8;

        let temp = Math.round(data.list[index].main.temp);
        let icon = getIcon(data.list[index].weather[0].main);
        let day = new Date(data.list[index].dt_txt).getDay();

        document.getElementById(`d${i+1}temp`).innerText = `+${temp}°C`;
        document.getElementById(`d${i+1}icon`).src = `icons/${icon}`;
        document.getElementById(`d${i+1}name`).innerText = days[day];
    }
}

function getIcon(weather) {
    weather = weather.toLowerCase();

    if (weather.includes("clear")) return "sunny.jpg";
    if (weather.includes("cloud")) return "cloudy.jpg";
    if (weather.includes("rain")) return "rainy.jpg";
    if (weather.includes("storm") || weather.includes("thunder")) return "storm.jpg";
    if (weather.includes("snow")) return "snow.jpg";
    if (weather.includes("fog") || weather.includes("mist")) return "fog.jpg";

    return "cloudy.jpg";
}
