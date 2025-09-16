
document.getElementById('checkWeather').addEventListener('click', getWeather);

function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const output = document.getElementById('weatherOutput');
    const apiKey = '972ce2fc6bbb021ace0b9f1a9c0439cf'; 

    if (!city) {
        output.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    output.innerHTML = "<p>Loading...</p>";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => {
            output.innerHTML = `
                <h3>Weather in ${data.name}, ${data.sys.country}</h3>
                <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
                <p><strong>Feels like:</strong> ${data.main.feels_like}°C</p>
                <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
                <p><strong>Weather:</strong> ${data.weather[0].main} (${data.weather[0].description})</p>
                <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
            `;
        })
        .catch(err => {
            output.innerHTML = `<p>Error: ${err.message}</p>`;
        });
}
