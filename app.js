// Paso 1: Crear el arreglo de productos
const productos = [
  { nombre: 'Laptop Pro', precio: 950, categoría: 'Tecnología' },
  { nombre: 'Audífonos Bluetooth', precio: 60, categoría: 'Tecnología' },
  { nombre: 'Cafetera Eléctrica', precio: 45, categoría: 'Hogar' },
  { nombre: 'Lámpara de Escritorio', precio: 25, categoría: 'Hogar' },
  { nombre: 'Balón de Fútbol', precio: 30, categoría: 'Deportes' },
  { nombre: 'Pesas 10kg', precio: 50, categoría: 'Deportes' },
];

// Referencias al DOM
const contenedor = document.getElementById('lista-productos');
const botonesCategoria = document.querySelectorAll('#filtros-categoria button');
const inputPrecioMax = document.getElementById('precio-max');
const btnFiltrarPrecio = document.getElementById('btn-filtrar-precio');

// Paso 2: Mostrar los productos en pantalla usando map()
function renderizarProductos(lista) {
  if (lista.length === 0) {
    contenedor.innerHTML = '<p>No se encontraron productos.</p>';
    return;
  }

  contenedor.innerHTML = lista
    .map(
      (producto) => `
      <div class="card">
        <h3>${producto.nombre}</h3>
        <p class="categoria">${producto.categoría}</p>
        <p class="precio">$${producto.precio}</p>
      </div>
    `
    )
    .join('');
}

// Paso 3: Filtrar por categoría usando filter()
botonesCategoria.forEach((boton) => {
  boton.addEventListener('click', () => {
    const categoriaSeleccionada = boton.dataset.categoria;

    if (categoriaSeleccionada === 'Todas') {
      renderizarProductos(productos);
    } else {
      const filtrados = productos.filter(
        (producto) => producto.categoría === categoriaSeleccionada
      );
      renderizarProductos(filtrados);
    }
  });
});

// Paso 4: Filtrar por precio máximo usando filter()
btnFiltrarPrecio.addEventListener('click', () => {
  const max = Number(inputPrecioMax.value);

  if (!inputPrecioMax.value || max < 0) {
    renderizarProductos(productos);
    return;
  }

  const filtrados = productos.filter((producto) => producto.precio <= max);
  renderizarProductos(filtrados);
});

// Cargar todos los productos al iniciar la página
renderizarProductos(productos);