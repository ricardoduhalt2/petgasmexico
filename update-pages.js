const fs = require('fs');
const path = require('path');

// Lista de páginas a actualizar
const pages = [
    'equipo.html',
    'combustibles.html',
    'contacto.html',
    'creditos.html',
    'maquinas.html'
];

// Contenido del script a insertar
const scriptToAdd = '    <script src="js/footer-loader.js"></script>\n';

// Actualizar cada página
pages.forEach(page => {
    const filePath = path.join(__dirname, page);
    
    // Leer el contenido del archivo
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error(`Error al leer el archivo ${page}:`, err);
            return;
        }
        
        // Verificar si el script ya existe
        if (data.includes('footer-loader.js')) {
            console.log(`El archivo ${page} ya está actualizado.`);
            return;
        }
        
        // Insertar el script antes de main.js o antes del cierre de body
        let updatedContent = data;
        
        // Caso 1: Si existe main.js, insertar antes
        const mainScriptIndex = data.indexOf('<script src="js/main.js"');
        if (mainScriptIndex !== -1) {
            updatedContent = 
                data.substring(0, mainScriptIndex) + 
                scriptToAdd + 
                data.substring(mainScriptIndex);
        } 
        // Caso 2: Insertar antes del cierre de body
        else {
            const bodyCloseIndex = data.lastIndexOf('</body>');
            if (bodyCloseIndex !== -1) {
                updatedContent = 
                    data.substring(0, bodyCloseIndex) + 
                    scriptToAdd + 
                    data.substring(bodyCloseIndex);
            } else {
                console.warn(`No se pudo encontrar el cierre de body en ${page}`);
                return;
            }
        }
        
        // Escribir el archivo actualizado
        fs.writeFile(filePath, updatedContent, 'utf8', (err) => {
            if (err) {
                console.error(`Error al escribir el archivo ${page}:`, err);
                return;
            }
            console.log(`Archivo ${page} actualizado correctamente.`);
        });
    });
});

console.log('Proceso de actualización completado.');
