document.addEventListener('DOMContentLoaded', () => {
    // Manejo de la barra de navegación al hacer scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Añadir efecto de hover suave a las tarjetas
    // Esto asegura que la tarjeta que hace hover quede por encima de las demás
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Bajamos el z-index de las demás tarjetas
            cards.forEach(c => {
                if (c !== card) {
                    c.style.zIndex = '1';
                }
            });
            // Subimos el z-index de la tarjeta actual
            card.style.zIndex = '20';
        });

        card.addEventListener('mouseleave', () => {
            // Restauramos el z-index
            cards.forEach(c => {
                c.style.zIndex = '1';
            });
        });
    });
});
