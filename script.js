const apiKey = "b1977932e90b8a5135cdd23235301e0b";

async function getWeather(){

const city=document.getElementById("city").value.trim();

const weather=document.getElementById("weather");

const error=document.getElementById("error");

const loading=document.getElementById("loading");

weather.style.display="none";

error.innerHTML="";

if(city===""){

error.innerHTML="Please enter a city.";

return;

}

loading.innerHTML="Loading...";

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`

);

if(!response.ok){

throw new Error("City not found");

}

const data=await response.json();

document.getElementById("cityName").innerHTML=data.name;

document.getElementById("temp").innerHTML=data.main.temp;

document.getElementById("humidity").innerHTML=data.main.humidity;

document.getElementById("wind").innerHTML=data.wind.speed;

document.getElementById("condition").innerHTML=data.weather[0].main;

document.getElementById("icon").src=
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

weather.style.display="block";

loading.innerHTML="";

}catch(err){

loading.innerHTML="";

error.innerHTML=err.message;

}

}