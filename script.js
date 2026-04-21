async function getWeather() {
    const city = document.getElementById("cityInput").value;

    const apiKey = "16b4a9b0530847d49bb53325262104";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("cityName").innerText = data.location.name;
        document.getElementById("temperature").innerText = 
            "Temperature: " + data.current.temp_c + "°C";
        document.getElementById("condition").innerText = 
            "Condition: " + data.current.condition.text;

    } catch (error) {
        alert("Error fetching weather data");
        console.log(error);
    }
}