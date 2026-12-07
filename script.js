
async function getWeather(){
 const city=document.getElementById("city").value.trim();
 const error=document.getElementById("error");
 if(!city){error.textContent="Enter a city name.";return;}
 error.textContent="Loading...";
 try{
  const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
  const data=await geo.json();
  if(!data.results)throw Error("City not found.");
  const c=data.results[0];
  const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude}&longitude=${c.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);
  const w=await res.json();
  document.getElementById("place").textContent=c.name;
  document.getElementById("temp").textContent=w.current.temperature_2m+"°C";
  document.getElementById("humidity").textContent="Humidity: "+w.current.relative_humidity_2m+"%";
  document.getElementById("wind").textContent="Wind: "+w.current.wind_speed_10m+" km/h";
  document.getElementById("condition").textContent="Current weather";
  error.textContent="";
 }catch(e){error.textContent=e.message+" Check your internet connection.";}
}
