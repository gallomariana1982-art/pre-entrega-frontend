// ==========================================
// 1. ESTADO GLOBAL Y LOCALSTORAGE (CARRITO)
// ==========================================
let carrito = JSON.parse(localStorage.getItem('carritoCursos')) || [];
let catalogoProductos = [];

const contenedorProductos = document.getElementById('productos-container');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarritoElemento = document.getElementById('total-carrito');
const contadorCarritoElemento = document.getElementById('contador-carrito');
const modalCarrito = document.getElementById('modal-carrito');

// ==========================================
// 2. CONSUMO DE API EXTERNA (ASYNC / AWAIT)
// ==========================================
async function cargarProductosDesdeAPI() {
    try {
        contenedorProductos.innerHTML = '<p class="cargando">Cargando catálogo desde la API...</p>';
        
        const respuesta = await fetch('https://fakestoreapi.com/products?limit=6');
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        
        const datos = await respuesta.json();
        
        catalogoProductos = datos.map(item => ({
            id: item.id,
            titulo: item.title.substring(0, 35) + (item.title.length > 35 ? '...' : ''),
            descripcion: item.description.substring(0, 85) + '...',
            precio: Math.round(item.price * 1000),
            imagen: item.image
        }));

        renderizarProductos(catalogoProductos);
    } catch (error) {
        console.error('Error al consumir la API:', error);
        contenedorProductos.innerHTML = `
            <p class="error-api">No se pudo conectar con la API externa. Intentá recargar la página.</p>
        `;
    }
}

// ==========================================
// 3. MANIPULACIÓN DEL DOM (RENDERIZADO)
// ==========================================
function renderizarProductos(productos) {
    contenedorProductos.innerHTML = '';

    productos.forEach(producto => {
        const card = document.createElement('article');
        card.classList.add('card-producto');

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.titulo}" loading="lazy">
            <h3>${producto.titulo}</h3>
            <p>${producto.descripcion}</p>
            <span class="precio">$${producto.precio.toLocaleString('es-AR')}</span>
            <button class="btn-carrito" data-id="${producto.id}">
                <i class="fa-solid fa-cart-shopping"></i> Agregar al carrito
            </button>
        `;

        contenedorProductos.appendChild(card);
    });
}

function actualizarCarritoDOM() {
    listaCarrito.innerHTML = '';
    let total = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<li class="carrito-vacio">Tu carrito está vacío.</li>';
    } else {
        carrito.forEach(item => {
            total += item.precio * item.cantidad;
            cantidadTotal += item.cantidad;

            const li = document.createElement('li');
            li.classList.add('item-carrito');
            li.innerHTML = `
                <div class="item-info">
                    <strong>${item.titulo}</strong>
                    <span>$${item.precio.toLocaleString('es-AR')} x ${item.cantidad}</span>
                </div>
                <div class="item-controles">
                    <button class="btn-cantidad" data-accion="restar" data-id="${item.id}">-</button>
                    <button class="btn-cantidad" data-accion="sumar" data-id="${item.id}">+</button>
                    <button class="btn-eliminar" data-id="${item.id}" aria-label="Eliminar">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
            listaCarrito.appendChild(li);
        });
    }

    totalCarritoElemento.textContent = `$${total.toLocaleString('es-AR')}`;
    contadorCarritoElemento.textContent = cantidadTotal;
    
    localStorage.setItem('carritoCursos', JSON.stringify(carrito));
}

// ==========================================
// 4. LÓGICA DEL CARRITO Y EVENTOS
// ==========================================
function agregarAlCarrito(idProducto) {
    const productoEncontrado = catalogoProductos.find(p => p.id === idProducto);
    if (!productoEncontrado) return;

    const itemExistente = carrito.find(item => item.id === idProducto);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ ...productoEncontrado, cantidad: 1 });
    }

    actualizarCarritoDOM();
}

contenedorProductos.addEventListener('click', (e) => {
    const boton = e.target.closest('.btn-carrito');
    if (boton) {
        const id = parseInt(boton.getAttribute('data-id'));
        agregarAlCarrito(id);
        
        const textoOriginal = boton.innerHTML;
        boton.innerHTML = '<i class="fa-solid fa-check"></i> ¡Agregado!';
        boton.style.backgroundColor = '#10b981';
        setTimeout(() => {
            boton.innerHTML = textoOriginal;
            boton.style.backgroundColor = '';
        }, 800);
    }
});

listaCarrito.addEventListener('click', (e) => {
    const btnCantidad = e.target.closest('.btn-cantidad');
    const btnEliminar = e.target.closest('.btn-eliminar');

    if (btnCantidad) {
        const id = parseInt(btnCantidad.getAttribute('data-id'));
        const accion = btnCantidad.getAttribute('data-accion');
        const item = carrito.find(p => p.id === id);

        if (item) {
            if (accion === 'sumar') item.cantidad++;
            if (accion === 'restar') {
                item.cantidad--;
                if (item.cantidad <= 0) {
                    carrito = carrito.filter(p => p.id !== id);
                }
            }
            actualizarCarritoDOM();
        }
    }

    if (btnEliminar) {
        const id = parseInt(btnEliminar.getAttribute('data-id'));
        carrito = carrito.filter(p => p.id !== id);
        actualizarCarritoDOM();
    }
});

document.getElementById('btn-abrir-carrito').addEventListener('click', () => {
    modalCarrito.classList.add('activo');
    modalCarrito.setAttribute('aria-hidden', 'false');
});

document.getElementById('btn-cerrar-carrito').addEventListener('click', () => {
    modalCarrito.classList.remove('activo');
    modalCarrito.setAttribute('aria-hidden', 'true');
});

document.getElementById('btn-vaciar-carrito').addEventListener('click', () => {
    carrito = [];
    actualizarCarritoDOM();
});

document.getElementById('btn-finalizar-compra').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('El carrito está vacío. Agregá algún producto primero.');
        return;
    }
    alert('¡Gracias por tu compra! Tu pedido fue procesado correctamente.');
    carrito = [];
    actualizarCarritoDOM();
    modalCarrito.classList.remove('activo');
    modalCarrito.setAttribute('aria-hidden', 'true');
});

// Accesibilidad por teclado: cerrar el carrito con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalCarrito.classList.contains('activo')) {
        modalCarrito.classList.remove('activo');
        modalCarrito.setAttribute('aria-hidden', 'true');
        document.getElementById('btn-abrir-carrito').focus();
    }
});

// Validación interactiva del formulario de contacto
const formContacto = document.getElementById('form-contacto');
const feedbackForm = document.getElementById('feedback-form');

formContacto.addEventListener('submit', (e) => {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (nombre.length < 3 || !email.includes('@') || mensaje.length < 10) {
        e.preventDefault();
        feedbackForm.textContent = 'Por favor, completá correctamente todos los campos (el mensaje debe tener al menos 10 caracteres).';
        feedbackForm.style.color = '#dc2626';
    } else {
        feedbackForm.textContent = 'Enviando mensaje...';
        feedbackForm.style.color = '#059669';
    }
});

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarProductosDesdeAPI();
    actualizarCarritoDOM();
});