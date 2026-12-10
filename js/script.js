// ===== MENÚ HAMBURGUESA (MÓVIL) =====
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
menuToggle.addEventListener("click", () => {
 menu.classList.toggle("active");
});
// ===== SUBMENÚS (CLIC EN MÓVIL) =====
const menuLinks = document.querySelectorAll(".menu-link");
menuLinks.forEach((link) => {
 link.addEventListener("click", (e) => {
 // Solo en móvil (ancho menor a 768px)
 if (window.innerWidth <= 768) {
 e.preventDefault();
 const item = link.parentElement;
 item.classList.toggle("active");
 }
 });
});
// Cerrar menú al hacer clic fuera (en móvil)
document.addEventListener("click", (e) => {
 if (window.innerWidth <= 768) {
 if (!e.target.closest(".navbar")) {
 menu.classList.remove("active");
 }
 }
});
// ===== CARRUSEL =====
const slides = document.querySelectorAll(".slide");
const puntos = document.querySelectorAll(".punto");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
let slideActual = 0;
let intervalo;
// Función para mostrar un slide específico
function mostrarSlide(indice) {
 // Quitar clase active de todos
 slides.forEach((slide) => slide.classList.remove("active"));
 puntos.forEach((punto) => punto.classList.remove("active"));
 // Agregar clase active al slide y punto actual
 slides[indice].classList.add("active");
 puntos[indice].classList.add("active");
 slideActual = indice;
}
// Función para avanzar al siguiente slide
function siguienteSlide() {
 slideActual = (slideActual + 1) % slides.length;
 mostrarSlide(slideActual);
}
// Función para retroceder al slide anterior
function anteriorSlide() {
 slideActual = (slideActual - 1 + slides.length) % slides.length;
 mostrarSlide(slideActual);
}
// Eventos de botones
btnNext.addEventListener("click", () => {
 siguienteSlide();
 reiniciarIntervalo();
});
btnPrev.addEventListener("click", () => {
 anteriorSlide();
 reiniciarIntervalo();
});
// Eventos de puntos indicadores
puntos.forEach((punto, indice) => {
 punto.addEventListener("click", () => {
 mostrarSlide(indice);
 reiniciarIntervalo();
 });
});
// Carrusel automático cada 4 segundos
function iniciarIntervalo() {
 intervalo = setInterval(siguienteSlide, 4000);
}
function reiniciarIntervalo() {
 clearInterval(intervalo);
 iniciarIntervalo();
}
// Iniciar carrusel automático
iniciarIntervalo();
// ===== BOTONES DE COMPRA =====
const botonesComprar = document.querySelectorAll(".btn-comprar");
let totalCarrito = 0;
let cantidadProductos = 0;
botonesComprar.forEach((boton) => {
 boton.addEventListener("click", () => {
 const producto = boton.getAttribute("data-producto");
 const precio = parseFloat(boton.getAttribute("data-precio"));
 totalCarrito += precio;
 cantidadProductos++;
 // Mostrar alerta de confirmación
 alert(
 "✅ Producto agregado:\n\n" +
 "Producto: " + producto + "\n" +
 "Precio: $" + precio.toFixed(2) + "\n\n" +
 "🛒 Carrito: " + cantidadProductos + " producto(s)\n" +
 "💰 Total: $" + totalCarrito.toFixed(2)
 );
 // Cambiar el texto del botón temporalmente
 const textoOriginal = boton.textContent;
 boton.textContent = "✔ Agregado";
 boton.style.background = "#16a34a";
 boton.disabled = true;
 setTimeout(() => {
 boton.textContent = textoOriginal;
 boton.style.background = "";
 boton.disabled = false;
 }, 1500);
 });
});