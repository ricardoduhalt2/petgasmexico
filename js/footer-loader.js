// Función para cargar scripts de forma segura
function loadScripts(container) {
    const scripts = container.getElementsByTagName('script');
    const scriptPromises = [];
    
    for (let i = 0; i < scripts.length; i++) {
        const script = scripts[i];
        const newScript = document.createElement('script');
        
        // Copiar atributos
        if (script.src) {
            newScript.src = script.src;
        } else {
            newScript.textContent = script.textContent;
        }
        
        // Copiar otros atributos
        Array.from(script.attributes).forEach(attr => {
            if (attr.name !== 'src' && attr.name !== 'type') {
                newScript.setAttribute(attr.name, attr.value);
            }
        });
        
        // Crear una promesa para cada script
        const scriptPromise = new Promise((resolve, reject) => {
            newScript.onload = resolve;
            newScript.onerror = reject;
            
            // Insertar el script en el documento
            script.parentNode.replaceChild(newScript, script);
        });
        
        scriptPromises.push(scriptPromise);
    }
    
    return Promise.all(scriptPromises);
}

// Función para cargar el footer dinámicamente
function loadFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) {
        console.warn('No se encontró el contenedor del footer');
        return;
    }
    
    // Mostrar indicador de carga optimizado
    const loadingIndicator = document.createElement('div');
    loadingIndicator.className = 'footer-loading';
    loadingIndicator.style.cssText = 'text-align: center; padding: 20px; color: #666;';
    loadingIndicator.textContent = 'Cargando...';
    
    // Limpiar el contenedor de manera eficiente
    while (footerPlaceholder.firstChild) {
        footerPlaceholder.removeChild(footerPlaceholder.firstChild);
    }
    footerPlaceholder.appendChild(loadingIndicator);
    
    // Función para insertar el footer
    const insertFooter = (html) => {
        try {
            const fragment = document.createDocumentFragment();
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;
            
            // Mover todos los nodos al fragmento
            while (tempDiv.firstChild) {
                fragment.appendChild(tempDiv.firstChild);
            }
            
            // Limpiar el placeholder y agregar el nuevo contenido
            while (footerPlaceholder.firstChild) {
                footerPlaceholder.removeChild(footerPlaceholder.firstChild);
            }
            footerPlaceholder.appendChild(fragment);
            
            // Cargar scripts del footer
            return loadScripts(footerPlaceholder)
                .then(() => {
                    console.log('Footer y sus scripts cargados exitosamente');
                    // Disparar evento personalizado cuando el footer esté completamente cargado
                    const event = new CustomEvent('footerLoaded', { 
                        detail: { success: true }
                    });
                    document.dispatchEvent(event);
                });
        } catch (e) {
            console.error('Error insertando el footer:', e);
            throw e;
        }
    };
    
    // Función para mostrar el footer de respuesto
    const showFallbackFooter = () => {
        try {
            const year = new Date().getFullYear();
            const fallbackFooter = `
                <footer class="site-footer">
                    <div class="container">
                        <div class="footer-content">
                            <div class="footer-logo">
                                <img src="img/logo-white.png" alt="PETGAS Logo" class="footer-logo-img">
                            </div>
                            <div class="footer-bottom">
                                <p>&copy; ${year} PETGAS. Todos los derechos reservados.</p>
                            </div>
                        </div>
                    </div>
                </footer>`;
            
            footerPlaceholder.innerHTML = fallbackFooter;
            console.log('Se cargó el footer de respuesto correctamente');
        } catch (e) {
            console.error('Error al insertar el footer de respuesto:', e);
            footerPlaceholder.innerHTML = `<footer><p>© ${new Date().getFullYear()} PETGAS</p></footer>`;
        }
    };
    
    // Función para cargar el footer
    const loadFooterContent = () => {
        // Usar fetch con manejo de caché
        const cacheBuster = `?_=${Date.now()}`;
        const footerUrl = `components/footer.html${cacheBuster}`;
        
        // Intentar cargar desde la red primero, luego de la caché si falla
        fetch(footerUrl, { 
            cache: 'no-store',
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.text();
        })
        .catch(() => {
            // Si falla, intentar desde la caché
            console.log('Reintentando cargar el footer desde caché...');
            return fetch('components/footer.html', { cache: 'force-cache' })
                .then(res => {
                    if (!res.ok) throw new Error('No se pudo cargar el footer desde la caché');
                    return res.text();
                });
        })
        .then(html => insertFooter(html))
        .catch(error => {
            console.error('Error al cargar el footer, mostrando versión de respuesto');
            showFallbackFooter();
        });
    };
    
    // Iniciar la carga del footer
    loadFooterContent();
}

// Exportar la función para que esté disponible globalmente
window.loadFooter = loadFooter;
