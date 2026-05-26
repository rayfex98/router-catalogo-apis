<script setup>
import { ref } from 'vue'
import informacion from '../services/api.json'
const productos = ref(informacion);
</script>

<template>
    <section class="catalogo">

        <article class="tarjeta" v-for="(producto, index) in productos" :key="index">
            <router-link :to="{ name: 'Producto', params: { id: producto.id } }" class="producto-enlace">
                <figure>
                    <img :src="producto.url_imagen" alt="">
                    <figcaption>{{ producto.titulo }}</figcaption>
                </figure>
                <p>{{ producto.descripcion }}</p>
                <p>${{ producto.precio }} stock: {{ producto.stock }}</p>
            </router-link>
        </article>

    </section>
</template>

<style scoped>
*{
    box-sizing: border-box;
    padding: 0;
    margin: 0;
}
.catalogo {
    padding: 5vh 0;
    display: flex;
    justify-content: space-evenly;
    flex-wrap: wrap;
    gap: .5rem;
}

.tarjeta {
    max-width: 350px;
    background-color: rgba(0, 0, 0, 0.5);
}
.producto-enlace{
    text-decoration: none;
    display: inline-block;
    width: 100%;
    height: 100%;
    padding: 1rem;
}
.tarjeta:hover{
    background-color: rgba(0, 0, 0, 0.7);
}
</style>