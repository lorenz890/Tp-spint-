import { getProductos, getCategorias } from './productosApi.js'
import { setProductos, renderProductos, llenarCategorias, inicializarListeners } from './productosUI.js'

async function inicializarApp() {
  try {
    const categorias = await getCategorias()
    llenarCategorias(categorias)

    const productos = await getProductos()
    setProductos(productos)
    renderProductos()

    inicializarListeners()
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error)
  }
}

inicializarApp()
