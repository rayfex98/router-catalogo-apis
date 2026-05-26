import {createRouter , createWebHistory} from 'vue-router';


const NotFound = () => import('../views/NotFound.vue')
const HomeView = () => import('../views/HomeView.vue')
const CatalogoView = () => import('../views/CatalogoView.vue')
const ProductoView = () => import('../views/ProductoView.vue')
const ApiView = () => import('../views/ApiView.vue')
const ClimaView = () => import('../views/ClimaView.vue')



const routes = [
{path: '/', component : HomeView, name: 'Home'},
{path: '/catalogo', component : CatalogoView, name: 'Catalogo'},
{path: '/producto/:id', component : ProductoView, name: 'Producto',props: true},
{path: '/api', component : ApiView, name: 'API',props: true},
{path: '/apiClima', component : ClimaView, name: 'APIClima',props: true},
{
path: '/:pathMatch(.*)*',
name: 'NotFound',
component: NotFound
}
    // Permite inyectar :id como una prop en el componente}

];
const router = createRouter({
history : createWebHistory(),
routes
});
export default router;
