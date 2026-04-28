// Mensaje de bienvenida al cargar
alert("Welcome to my Pet Gallery!");

// Interactividad: Al hacer clic en una tarjeta, cambia su color de fondo
const cards = document.querySelectorAll('.pet-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        card.style.backgroundColor = "#A53860"; 
        alert("You clicked on a lovely pet!");
    });
});
