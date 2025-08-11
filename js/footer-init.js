// Función para inicializar el footer en todas las páginas
function initFooter() {
    // Verificar si el footer ya está inicializado
    if (window.petgasFooterInitialized) {
        console.log('Footer ya inicializado');
        return;
    }

    // Crear o actualizar el contenedor del footer
    let footerContainer = document.querySelector('footer.site-footer, #footer-placeholder');
    
    // Si no existe ningún contenedor, crear uno al final del body
    if (!footerContainer) {
        footerContainer = document.createElement('footer');
        footerContainer.className = 'site-footer';
        document.body.appendChild(footerContainer);
    } 
    // Si existe un div con id footer-placeholder, convertirlo en un footer
    else if (footerContainer.id === 'footer-placeholder') {
        const newFooter = document.createElement('footer');
        newFooter.className = 'site-footer';
        footerContainer.parentNode.replaceChild(newFooter, footerContainer);
        footerContainer = newFooter;
    }

    // Cargar el footer si la función está disponible
    if (typeof loadFooter === 'function') {
        console.log('Cargando footer...');
        loadFooter();
    } else {
        console.error('La función loadFooter no está disponible');
    }
}

// Inicializar el footer cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
} else {
    initFooter();
}

// Hacer la función disponible globalmente
window.initFooter = initFooter;
