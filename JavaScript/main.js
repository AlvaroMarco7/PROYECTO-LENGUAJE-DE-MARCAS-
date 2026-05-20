const productos = [
  {
    id: 1,
    nombre: "Rossignol Hero Elite MT TI",
    marca: "Rossignol",
    categoria: "pista",
    precio: 849,
    precioAnterior: null,
    puntuacion: 4.8,
    reseñas: 124,
    imagen: "https://images.unsplash.com/photo-1565992441121-4367b2371654?w=400&q=80",
    etiqueta: "top",
    descripcion: "El esquí de pista más técnico para carving agresivo."
  },
  {
    id: 2,
    nombre: "Salomon QST Blank 112",
    marca: "Salomon",
    categoria: "freeride",
    precio: 699,
    precioAnterior: 890,
    puntuacion: 4.9,
    reseñas: 87,
    imagen: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=80",
    etiqueta: "oferta",
    descripcion: "Flotabilidad extrema en nieve polvo y off-piste."
  },
  {
    id: 3,
    nombre: "Dynafit Blacklight 80",
    marca: "Dynafit",
    categoria: "travesia",
    precio: 749,
    precioAnterior: null,
    puntuacion: 4.7,
    reseñas: 56,
    imagen: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=400&q=80",
    etiqueta: "nuevo",
    descripcion: "El más ligero del mercado para travesía alpina."
  },
  {
    id: 4,
    nombre: "K2 Mindbender 99Ti",
    marca: "K2",
    categoria: "freeride",
    precio: 629,
    precioAnterior: null,
    puntuacion: 4.6,
    reseñas: 93,
    imagen: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80",
    etiqueta: null,
    descripcion: "Versatilidad total. Del carving a la nieve fresca."
  },
  {
    id: 5,
    nombre: "Head Kore 93",
    marca: "Head",
    categoria: "freeride",
    precio: 589,
    precioAnterior: 720,
    puntuacion: 4.5,
    reseñas: 71,
    imagen: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
    etiqueta: "oferta",
    descripcion: "Construcción Graphene ultraligera. Off-piste ágil."
  },
  {
    id: 6,
    nombre: "Atomic Redster G9 RS",
    marca: "Atomic",
    categoria: "pista",
    precio: 1099,
    precioAnterior: null,
    puntuacion: 5.0,
    reseñas: 38,
    imagen: "https://images.unsplash.com/photo-1567459169668-cf36bfff87f4?w=400&q=80",
    etiqueta: "top",
    descripcion: "Tecnología de Copa del Mundo para el más exigente."
  },
  {
    id: 7,
    nombre: "Fischer Transalp 82",
    marca: "Fischer",
    categoria: "travesia",
    precio: 529,
    precioAnterior: null,
    puntuacion: 4.4,
    reseñas: 45,
    imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    etiqueta: "nuevo",
    descripcion: "Ligero para subir, seguro para bajar. El equilibrio perfecto."
  },
  {
    id: 8,
    nombre: "Völkl Revolt 96",
    marca: "Völkl",
    categoria: "freeride",
    precio: 669,
    precioAnterior: null,
    puntuacion: 4.7,
    reseñas: 62,
    imagen: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=80",
    etiqueta: null,
    descripcion: "Dinamismo y diversión en cualquier terreno."
  }
];


let carrito = [];


function generarEstrellas(puntuacion) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.round(puntuacion)) {
      html += '<i class="bi bi-star-fill"></i>';
    } else {
      html += '<i class="bi bi-star"></i>';
    }
  }
  return html;
}


function crearTarjeta(producto) {

  let htmlEtiqueta = '';
  if (producto.etiqueta === 'nuevo') {
    htmlEtiqueta = '<span class="etiqueta etiqueta-nuevo">Nuevo</span>';
  } else if (producto.etiqueta === 'oferta') {
    htmlEtiqueta = '<span class="etiqueta etiqueta-oferta">Oferta</span>';
  } else if (producto.etiqueta === 'top') {
    htmlEtiqueta = '<span class="etiqueta etiqueta-top">Top</span>';
  }

  let htmlPrecioAnterior = '';
  if (producto.precioAnterior) {
    htmlPrecioAnterior = `<span class="precio-anterior">${producto.precioAnterior}€</span>`;
  }

  return `
    <div class="col-sm-6 col-lg-4 col-xl-3">
      <div class="tarjeta-producto animar">
        <div class="tarjeta-imagen">
          <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
          ${htmlEtiqueta}
        </div>
        <div class="tarjeta-cuerpo">
          <p class="tarjeta-marca">${producto.marca}</p>
          <p class="tarjeta-nombre">${producto.nombre}</p>
          <div class="tarjeta-estrellas">
            ${generarEstrellas(producto.puntuacion)}
            <span>(${producto.reseñas})</span>
          </div>
          <div class="tarjeta-pie">
            <div>
              ${htmlPrecioAnterior}
              <span class="precio-actual">${producto.precio}€</span>
            </div>
            <button class="btn-anadir" onclick="añadirAlCarrito(${producto.id})" title="Añadir al carrito">
              <i class="bi bi-bag-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}


function añadirAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  if (!producto) return;

  const yaExiste = carrito.find(item => item.id === idProducto);

  if (yaExiste) {
    yaExiste.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();

  mostrarToast(`${producto.nombre} añadido al carrito`);
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter(item => item.id !== idProducto);
  actualizarCarrito();
}


function actualizarCarrito() {

  const totalArticulos = carrito.reduce((suma, item) => suma + item.cantidad, 0);

  const badge = document.getElementById('carrito-badge');
  if (badge) {
    badge.textContent = totalArticulos;
    badge.style.display = totalArticulos > 0 ? 'flex' : 'none';
  }

  const contenedor = document.getElementById('lista-carrito');
  const totalEl     = document.getElementById('total-carrito');

  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="bi bi-bag-x" style="font-size:2.5rem"></i>
        <p class="mt-2">Tu carrito está vacío</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = '0€';
    return;
  }

  let html = '';
  let total = 0;

  carrito.forEach(item => {
    total += item.precio * item.cantidad;
    html += `
      <div class="item-carrito">
        <img src="${item.imagen}" alt="${item.nombre}">
        <div style="flex:1; min-width:0">
          <p class="item-carrito-nombre mb-0">${item.nombre}</p>
          <p class="item-carrito-precio mb-0">${item.precio}€ × ${item.cantidad}</p>
        </div>
        <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})" title="Eliminar">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;
  });

  contenedor.innerHTML = html;
  if (totalEl) totalEl.textContent = total + '€';
}


function mostrarToast(mensaje) {
  const toast = document.getElementById('toast-confirmacion');
  const toastMensaje = document.getElementById('toast-mensaje');

  if (!toast || !toastMensaje) return;

  toastMensaje.textContent = mensaje;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}


function filtrarProductos(categoria) {

  document.querySelectorAll('.btn-filtro').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById('filtro-' + categoria)?.classList.add('active');

  const productosFiltrados = categoria === 'todos'
    ? productos
    : productos.filter(p => p.categoria === categoria);

  const contenedor = document.getElementById('grid-productos');
  if (!contenedor) return;

  contenedor.innerHTML = productosFiltrados.map(p => crearTarjeta(p)).join('');
}


document.addEventListener('DOMContentLoaded', function () {

  const grid = document.getElementById('grid-productos');
  if (grid) {
    filtrarProductos('todos');
  }

  actualizarCarrito();

  const paginaActual = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === paginaActual || (paginaActual === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});