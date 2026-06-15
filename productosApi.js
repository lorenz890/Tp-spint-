const API_URL = 'http://localhost:3000/api'

export async function getProductos() {
  try {
    const response = await fetch(`${API_URL}/products`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching productos:', error)
    return []
  }
}

export async function getCategorias() {
  try {
    const response = await fetch(`${API_URL}/categories`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching categorías:', error)
    return []
  }
}

export async function postProducto(producto) {
  const response = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto)
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Error al agregar producto')
  }
  return data
}

export async function deleteProducto(id) {
  const response = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' })
  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.error || 'Error al eliminar producto')
  }
  return true
}

export async function updateProducto(id, productoEditado) {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productoEditado)
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Error al editar producto')
  }
  return data
}

export async function getProductoById(id) {
  try {
    const response = await fetch(`${API_URL}/products/${id}`)
    const producto = await response.json()
    return producto
  } catch (error) {
    console.error('Error fetching producto by ID:', error)
    return null
  }
}
