<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import productosData from '../services/api.json'

const route = useRoute()
const producto = ref(null)
const errorCarga = ref(false)

// Función para obtener el producto basado en el ID
const buscarProducto = (id) => {
  const encontrado = productosData.find(p => p.id === id)
  if (encontrado) {
    producto.value = encontrado
    errorCarga.value = false
  } else {
    producto.value = null
    errorCarga.value = true
  }
}

// Cargar el producto al montar el componente
onMounted(() => {
  buscarProducto(route.params.id)
})

// Watcher para detectar cambios en el parámetro de la ruta ':id'
// Esto es crucial porque si navegamos entre productos, Vue reutiliza el componente
// y no vuelve a ejecutar el ciclo 'onMounted'.
watch(
  () => route.params.id,
  (newId) => {
    buscarProducto(newId)
  }
)

// Formateador de precios en ARS
const formatPrecio = (valor) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  }).format(valor)
}
</script>

<template>
  <div class="detalle-container">
    <!-- Estado: Producto No Encontrado (Error 404 integrado) -->
    <div v-if="errorCarga" class="error-detalle">
      <div class="error-icono">⚠️</div>
      <h2>Producto no encontrado</h2>
      <p>El código de producto <code>"{{ route.params.id }}"</code> no existe en nuestra base de datos.</p>
      <RouterLink to="/catalogo" class="btn btn-primary">Volver al Catálogo</RouterLink>
    </div>

    <!-- Estado: Detalle del Producto Cargado -->
    <div v-else-if="producto" class="producto-detalle-layout">
      <!-- Sección del Producto -->
      <div class="producto-principal">
        <div class="imagen-container">
          <img :src="producto.url_imagen" :alt="producto.titulo" class="imagen-producto" />
        </div>
        
        <div class="info-container">
          <h1 class="titulo">{{ producto.titulo }}</h1>
          
          <div class="precio-badge">
            {{ formatPrecio(producto.precio) }}
          </div>

          <p class="descripcion">{{ producto.descripcion }}</p>

          <div class="stock-status" :class="{ 'sin-stock': producto.stock === 0, 'bajo-stock': producto.stock > 0 && producto.stock <= 5 }">
            <span class="indicador"></span>
            <span v-if="producto.stock === 0">Sin stock disponible</span>
            <span v-else-if="producto.stock <= 5">¡Últimas {{ producto.stock }} unidades disponibles!</span>
            <span v-else>Stock disponible: {{ producto.stock }} unidades</span>
          </div>

          <div class="compra-acciones">
            <button class="btn btn-compra" :disabled="producto.stock === 0">
              {{ producto.stock === 0 ? 'Sin Stock' : 'Añadir al Carrito' }}
            </button>
            <RouterLink to="/catalogo" class="btn btn-volver">
              Volver al Catálogo
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Sección de Recomendados (Demuestra el funcionamiento del Watcher) -->
      <div class="recomendados-seccion">
        <h3 class="recomendados-titulo">Otros productos que te pueden interesar</h3>
        <p class="recomendados-sub">Hacé clic para navegar y comprobar cómo el <code>watch()</code> actualiza la vista reactivamente.</p>
        <div class="recomendados-grid">
          <RouterLink 
            v-for="rec in productosRecomendados" 
            :key="rec.id" 
            :to="{ name: 'ProductoDetalle', params: { id: rec.id } }"
            class="recomendado-card"
          >
            <div class="rec-imagen-wrapper">
              <img :src="rec.url_imagen" :alt="rec.titulo" />
            </div>
            <div class="rec-info">
              <h4>{{ rec.titulo }}</h4>
              <span class="rec-precio">{{ formatPrecio(rec.precio) }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detalle-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
  width: 100%;
}

/* Estilo para error 404 dentro del componente */
.error-detalle {
  text-align: center;
  padding: 60px 20px;
  background: var(--accent-bg);
  border: 1px dashed var(--accent-border);
  border-radius: 16px;
  box-shadow: var(--shadow);
}

.error-icono {
  font-size: 4rem;
  margin-bottom: 20px;
}

.error-detalle h2 {
  font-size: 2rem;
  color: var(--text-h);
  margin-bottom: 15px;
}

.error-detalle p {
  color: var(--text);
  margin-bottom: 30px;
  font-size: 1.1rem;
}

/* Layout del producto */
.producto-principal {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow);
  padding: 40px;
  margin-bottom: 50px;
  text-align: left;
}

.imagen-container {
  background: var(--code-bg);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  border: 1px solid var(--border);
}

.imagen-producto {
  width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
}

.info-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.titulo {
  font-size: 2.2rem;
  color: var(--text-h);
  margin: 0 0 15px 0;
  line-height: 1.2;
}

.precio-badge {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-h);
  margin-bottom: 25px;
}

.descripcion {
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--text);
  margin-bottom: 25px;
}

.stock-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #10b981; /* Verde */
  margin-bottom: 30px;
  background: rgba(16, 185, 129, 0.1);
  padding: 6px 12px;
  border-radius: 6px;
  align-self: flex-start;
}

.stock-status .indicador {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #10b981;
}

.stock-status.bajo-stock {
  color: #f59e0b; /* Amarillo/Naranja */
  background: rgba(245, 158, 11, 0.1);
}

.stock-status.bajo-stock .indicador {
  background-color: #f59e0b;
}

.stock-status.sin-stock {
  color: #ef4444; /* Rojo */
  background: rgba(239, 68, 68, 0.1);
}

.stock-status.sin-stock .indicador {
  background-color: #ef4444;
}

.compra-acciones {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
  text-align: center;
}

.btn-compra {
  background: var(--accent);
  color: var(--bg);
  flex-grow: 1;
  box-shadow: 0 4px 14px var(--accent-border);
}

.btn-compra:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: brightness(1.1);
  box-shadow: 0 6px 20px var(--accent-border);
}

.btn-compra:disabled {
  background: var(--border);
  color: var(--text);
  cursor: not-allowed;
  box-shadow: none;
}

.btn-volver {
  background: var(--bg);
  color: var(--text-h);
  border: 1px solid var(--border);
}

.btn-volver:hover {
  background: var(--border);
}

/* Sección de Recomendados */
.recomendados-seccion {
  border-top: 1px solid var(--border);
  padding-top: 40px;
  text-align: left;
}

.recomendados-titulo {
  font-size: 1.5rem;
  color: var(--text-h);
  margin: 0 0 5px 0;
}

.recomendados-sub {
  font-size: 0.9rem;
  color: var(--text);
  margin: 0 0 25px 0;
}

.recomendados-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.recomendado-card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: var(--shadow);
}

.recomendado-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-border);
  box-shadow: 0 6px 15px rgba(170, 59, 255, 0.15);
}

.rec-imagen-wrapper {
  background: var(--code-bg);
  padding: 10px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.rec-imagen-wrapper img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.recomendado-card:hover .rec-imagen-wrapper img {
  transform: scale(1.05);
}

.rec-info {
  padding: 15px;
}

.rec-info h4 {
  font-size: 0.95rem;
  color: var(--text-h);
  margin: 0 0 8px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rec-precio {
  font-size: 1rem;
  font-weight: 700;
  color: var(--accent);
}

@media (max-width: 768px) {
  .producto-principal {
    grid-template-columns: 1fr;
    padding: 20px;
    gap: 20px;
  }
  .recomendados-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  .titulo {
    font-size: 1.8rem;
  }
}
</style>