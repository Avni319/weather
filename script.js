document.addEventListener("DOMContentLoaded", function() {
    const cityInput = document.getElementById("city-input");
    const getWeatherButton = document.getElementById("get-weather-btn");
    const weatherinfo = document.getElementById("weather-info");
    const cityNameElement = document.getElementById("city-name");
    const temperatureElement = document.getElementById("temperature");
    const descriptionElement = document.getElementById("description");
    const errormessageElement = document.getElementById("error-message");
    const apiKey="da32c6855025d0a27c764cb52efde97e";

        getWeatherButton.addEventListener("click", async() => {
            const city = cityInput.value.trim();
            if (!city) return;
            try{
                const weatherData = await fetchWeatherData(city);
                displayWeatherData(weatherData);
            }
            catch(error){
                displayError("Failed to fetch weather data. Please try again later.");
            }
            async function fetchWeatherData(city) {
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const data = await response.json();
                return data;
            }
            function displayWeatherData(weatherData) {
                console.log(weatherData);
                const {name, main, weather} = weatherData;
                cityNameElement.textContent = name;
                temperatureElement.textContent = `Temperature: ${main.temp} °C`;
                descriptionElement.textContent = `Description: ${weather[0].description}`;
                weatherinfo.classList.remove("hidden");
                errormessageElement.classList.add("hidden");    
            }
            function displayError(message) {
                weatherinfo.classList.add("hidden");
                errormessageElement.classList.remove("hidden");
            }
        });
    });