document.addEventListener('DOMContentLoaded' , ()=>{
    const cityInput = document.getElementById("city-input");
    const getWeatherButton = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");

    const API_KEY = "5eda9a4ad14cf4b84eae0ca607543b86";//env variables

    getWeatherButton.addEventListener("click",async()=>{
        const city = cityInput.value.trim();
        if(!city)return ;

        try {
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);
        } catch (error) {
            showError();
        }

    });

    async function fetchWeatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response= await fetch(url);//fetch gives an object
        console.log(response);
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        return data;
    }

    function displayWeatherData(data){
        console.log(data);
        weatherInfo.classList.remove('hidden');
        errorMessage.classList.add('hidden');
        const {name, main , weather} = data;
        cityNameDisplay.textContent=name;
        temperatureDisplay.textContent=`Temperature : ${main.feels_like} `;
        descriptionDisplay.textContent=`${weather[0].description}`;
    }

    function showError(){
        weatherInfo.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
});