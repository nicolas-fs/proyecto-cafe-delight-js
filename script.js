// ========== DATOS DE PRODUCTOS (simulando base de datos) ==========
const productos = [
    {
        id: 1,
        nombre: "Expreso Italiano",
        precio: 1200,
        categoria: "grano",
        imagen: "https://images.pexels.com/photos/225769/pexels-photo-225769.jpeg?auto=compress&cs=tinysrgb&w=600",
        descripcion: "Intenso, cuerpo balanceado y notas a chocolate."
    },
    {
        id: 2,
        nombre: "Latte Art",
        precio: 1500,
        categoria: "molido",
        imagen: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600",
        descripcion: "Suave, con leche cremosa y un toque de vainilla."
    },
    {
        id: 3,
        nombre: "Cold Brew",
        precio: 1800,
        categoria: "molido",
        imagen: "https://images.pexels.com/photos/324574/pexels-photo-324574.jpeg?auto=compress&cs=tinysrgb&w=600",
        descripcion: "Extracción en frío, refrescante y bajo en acidez."
    },
    {
        id: 4,
        nombre: "Cafetera Italiana",
        precio: 3500,
        categoria: "accesorio",
        imagen: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600",
        descripcion: "Diseño clásico para preparar el mejor expreso en casa."
    },
    {
        id: 5,
        nombre: "Café en Grano Etiopía",
        precio: 2200,
        categoria: "grano",
        imagen: "https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=600",
        descripcion: "Notas florales y cítricas, origen único."
    }
];

// ========== VARIABLES GLOBALES ==========
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let categoriaActiva = "all";

// ========== ELEMENTOS DOM ==========
const productsContainer = document.getElementById("products-container");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalSpan = document.getElementById("cart-total");
const cartCountSpan = document.getElementById("cart-count");
const closeCartBtn = document.querySelector(".close-cart");
const cartBtn = document.getElementById("cart-btn");
const filterBtns = document.querySelectorAll(".filter-btn");
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

// ========== FUNCIONES ==========

// Renderizar productos según categoría activa
function renderProductos() {
    const productosFiltrados = categoriaActiva === "all" 
        ? productos 
        : productos.filter(p => p.categoria === categoriaActiva);
    
    productsContainer.innerHTML = "";
    productosFiltrados.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="card-info">
                <h3>${producto.nombre}</h3>
                <p class="price">$${producto.precio}</p>
                <p class="description">${producto.descripcion}</p>
                <button class="btn-buy" data-id="${producto.id}">Agregar al carrito</button>
            </div>
        `;
        productsContainer.appendChild(card);
    });

    // Agregar eventos a los botones "Agregar"
    document.querySelectorAll(".btn-buy").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt(btn.getAttribute("data-id"));
            agregarAlCarrito(id);
        });
    });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarCarrito();
}

// Actualizar visualización del carrito (modal y contador)
function actualizarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
    actualizarContador();
}

function renderCarrito() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("cart-item");
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.nombre}</h4>
                <p>$${item.precio} x ${item.cantidad}</p>
            </div>
            <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });
    cartTotalSpan.textContent = total;
    // Eventos eliminar
    document.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            eliminarDelCarrito(id);
        });
    });
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

function actualizarContador() {
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    cartCountSpan.textContent = totalItems;
}

// Manejo del modal del carrito
function openCartModal() {
    cartModal.style.display = "flex";
}
function closeCartModal() {
    cartModal.style.display = "none";
}
cartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openCartModal();
});
closeCartBtn.addEventListener("click", closeCartModal);
// Cerrar al hacer clic fuera del contenido
cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCartModal();
});

// Filtros
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaActiva = btn.getAttribute("data-category");
        renderProductos();
    });
});

// Menú hamburguesa (JS)
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Validación y envío del formulario de contacto
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function validateForm() {
    let isValid = true;
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    // Limpiar errores previos
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // Validar nombre
    if (name.value.trim() === "") {
        nameError.textContent = "El nombre es obligatorio";
        isValid = false;
    }
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        emailError.textContent = "Ingresá un email válido";
        isValid = false;
    }
    // Validar mensaje
    if (message.value.trim() === "") {
        messageError.textContent = "El mensaje no puede estar vacío";
        isValid = false;
    }
    return isValid;
}

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateForm()) {
        formStatus.textContent = "¡Mensaje enviado con éxito! Te contactaremos pronto.";
        formStatus.className = "form-status success";
        contactForm.reset();
        setTimeout(() => {
            formStatus.textContent = "";
            formStatus.className = "form-status";
        }, 5000);
    } else {
        formStatus.textContent = "Por favor, corrige los errores del formulario.";
        formStatus.className = "form-status error";
        setTimeout(() => {
            formStatus.textContent = "";
            formStatus.className = "form-status";
        }, 5000);
    }
});

// Inicializar todo
function init() {
    renderProductos();
    renderCarrito();
    actualizarContador();
}

init();