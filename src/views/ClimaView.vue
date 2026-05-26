<script setup>
const getApiData = async () => {
        const url = "https://api.openweathermap.org/data/2.5/weather?q=Berlin&appid=903507f17d707fecd352d38301efba77&units=metric";
        const response = await fetch(url);
        const data = await response.json();
        const { main, weather, wind, name } = data;
        console.log(data);
        document.querySelector(".climaContenedor").innerHTML = ` <h2>Clima en ${name}</h2>
          <p>Temperatura: ${main.temp} °C</p>
          <p>Descripción: ${weather[0].description}</p>
          <p>Humedad: ${main.humidity}%</p>
          <p>Presión: ${main.pressure} hPa</p>
          <p>Viento: ${wind.speed} m/s</p>
          <p>Dirección del viento: ${wind.deg}°</p>
          <p>Sensación térmica: ${main.feels_like} °C</p>`;
    }
getApiData();
</script>

<template >
    <h1>Revisar el clima</h1>
    <article class="climaContenedor">
    </article>
</template>

<style scoped>
    .climaContenedor{
        width: clamp(200px, 60vw, 100%);
        margin: 0 auto;
    }
    .climaContenedor img{
        width: 100%;
    }
</style>