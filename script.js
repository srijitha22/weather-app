// script.js
const apiKey="a43cfa797244450da77db78aa21762ec";
async function getWeather(){
    const city=document.getElementById("city").value;
    const result=document.getElementById("result");

    if(!city){
        result.innerHTML="Please enter city name!";
        return;
    }
    try{
        const response=await fetch(
             `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
        const data = await response.json();

        if (data.cod === "404") {
      result.innerHTML = "City not found!";
      return;


    }
    result.innerHTML=`
     <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 Temp: ${data.main.temp}°C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    result.innerHTML = "Error fetching data!";
  }
}
