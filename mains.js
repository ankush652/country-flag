document.getElementById("SubmitBtn").addEventListener("click", function() {
    let city = document.getElementById("city").value;
    let apiKey = "YOUR_API_KEY_HERE";  // <-- Replace this with your actual OpenWeatherMap API key

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then((response) => {
        if (!response.ok) throw new Error("City not found");
        return response.json();
    })
    .then((data) => {
        console.log(data);
        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("temperature").innerHTML = data.main.temp;
        document.getElementById("description").innerHTML = data.weather[0].description;
        document.getElementById("humidity").innerHTML = data.main.humidity;
        document.getElementById("wind").innerHTML = data.wind.speed;
    })
    .catch((error) => {
        alert("Error: " + error.message);
    });
});
