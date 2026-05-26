<script setup>
const getApiData = async () => {
        const url = "https://cataas.com/cat?json=true";
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        document.querySelector(".michiContenedor").innerHTML = `<img src="${data.url}" alt="Un michi">`;
    }
getApiData();
</script>

<template >
    <h1>Importador de animales--</h1>
    <article class="michiContenedor">
    </article>
</template>

<style scoped>
    .michiContenedor{
        width: clamp(200px, 60vw, 100%);
        margin: 0 auto;
    }
    .michiContenedor img{
        width: 100%;
    }
</style>