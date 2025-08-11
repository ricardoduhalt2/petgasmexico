# Guía del Sistema de Traducción

## Visión General

Este documento describe el funcionamiento del sistema de traducción y los botones de cambio de idioma en el sitio web de PETGAS. El sistema está diseñado para permitir la localización del sitio en múltiples idiomas, con un enfoque en la experiencia del usuario y el rendimiento.

## Estructura de Archivos

- `js/translations.js` - Contiene todas las cadenas de texto traducidas
- `js/main.js` - Lógica principal del sistema de traducción
- `js/load-components.js` - Carga dinámica de componentes y manejo de eventos
- `components/header.html` - Encabezado del sitio con menú de navegación
- `components/footer.html` - Pie de página del sitio
- `css/header-styles.css` - Estilos específicos del encabezado
- `css/flags.css` - Estilos para los botones de cambio de idioma

## Componentes Dinámicos

### Header Dinámico
El encabezado se carga dinámicamente desde `components/header.html` y contiene:
- Logo de PETGAS con enlace a la página de inicio
- Menú de navegación principal
- Selector de idioma
- Botón de menú móvil (solo visible en dispositivos pequeños)

### Footer Dinámico
El pie de página se carga dinámicamente desde `components/footer.html` e incluye:
- Información de contacto
- Enlaces a redes sociales
- Enlaces legales
- Aviso de derechos de autor

### Archivos HTML Traducibles
Los siguientes archivos deben estar preparados para soportar múltiples idiomas:
- `index.html` - Página principal
- `equipo.html` - Información del equipo
- `maquinas.html` - Detalles de las máquinas
- `combustibles.html` - Información sobre combustibles
- `creditos.html` - Créditos plásticos
- `contacto.html` - Formulario de contacto

### Estructura del Menú Principal
El menú de navegación principal contiene los siguientes elementos:

| Ruta | Clave de Traducción | Texto en Español |
|------|---------------------|------------------|
| index.html | nav.inicio | INICIO |
| equipo.html | nav.equipo | EQUIPO |
| maquinas.html | nav.maquinas | NUESTRAS MÁQUINAS |
| combustibles.html | nav.combustibles | COMBUSTIBLES |
| creditos.html | nav.creditos | CRÉDITOS PLÁSTICOS |
| contacto.html | nav.contacto | CONTACTO |

## Flujo de Inicialización

1. **Carga de la Página**
   - Se carga el HTML base
   - Se ejecuta `loadComponents()` para cargar el header y footer dinámicamente
   - Se inicializa el sistema de traducción

2. **Carga del Header**
   - Se carga `components/header.html` vía AJAX
   - Una vez cargado, se inicializan los botones de idioma
   - Se configura el evento de clic para los botones de idioma

3. **Inicialización del Traductor**
   - Se verifica si hay un idioma guardado en `localStorage`
   - Si no hay idioma guardado, se usa el idioma por defecto (español)
   - Se actualiza la interfaz de usuario con el idioma seleccionado

## Funcionamiento de los Botones de Idioma

### Estructura HTML

Los botones de idioma deben estar en el header con la siguiente estructura:

```html
<div class="language-selector-container">
    <div class="language-selector">
        <button class="language-flag" data-lang="es" aria-label="Español">
            <span class="sr-only">Español</span>
            <span>ES</span>
        </button>
        <button class="language-flag" data-lang="en" aria-label="English">
            <span class="sr-only">English</span>
            <span>EN</span>
        </button>
    </div>
</div>
```

### Comportamiento Esperado

1. **Al hacer clic en un botón de idioma**:
   - Se actualiza el idioma en `localStorage`
   - Se actualiza el atributo `lang` del elemento `html`
   - Se actualizan todos los textos en la página
   - Se resalta visualmente el botón del idioma activo

2. **Al cargar la página**:
   - Se verifica el idioma guardado en `localStorage`
   - Si no hay idioma guardado, se usa el idioma por defecto (español)
   - Se resalta el botón del idioma activo

## Sistema de Traducción

### Estructura del Archivo de Traducciones

El archivo `translations.js` contiene un objeto con todas las traducciones organizadas por idioma y categoría:

```javascript
window.translations = {
    es: {
        nav: {
            inicio: "INICIO",
            equipo: "EQUIPO",
            // ... más traducciones
        },
        // ... más categorías
    },
    en: {
        nav: {
            inicio: "HOME",
            equipo: "TEAM",
            // ... más traducciones
        },
        // ... más categorías
    }
};
```

### Cómo Añadir Textos Traducibles

1. **Texto Simple**:
   ```html
   <span data-translate="clave.traduccion">Texto por defecto</span>
   ```

2. **Atributos HTML**:
   ```html
   <input type="text" data-translate-attr="placeholder:clave.placeholder">
   ```

3. **Títulos y Metadatos**:
   ```html
   <title data-translate="meta.title">Título por defecto</title>
   <meta name="description" data-translate-attr="content:meta.description" content="Descripción por defecto">
   ```

## Elementos Traducibles por Página

### Página de Inicio (index.html)
- Título principal
- Subtítulos y textos descriptivos
- Llamados a la acción
- Textos de tarjetas informativas
- Títulos de secciones

### Página de Equipo (equipo.html)
- Nombres de los miembros del equipo
- Cargos y descripciones
- Títulos de secciones
- Textos descriptivos

### Página de Máquinas (maquinas.html)
- Nombres de máquinas
- Especificaciones técnicas
- Descripciones de funcionalidad
- Títulos de secciones

### Página de Combustibles (combustibles.html)
- Tipos de combustible
- Especificaciones
- Ventajas y beneficios
- Títulos de secciones

### Página de Créditos (creditos.html)
- Términos y condiciones
- Proceso de obtención
- Beneficios
- Preguntas frecuentes

### Página de Contacto (contacto.html)
- Etiquetas de formulario
- Placeholders
- Mensajes de validación
- Mensajes de éxito/error

## Manejo de Errores

El sistema incluye manejo de errores para los siguientes casos:

1. **Idioma no soportado**: Si se intenta cambiar a un idioma no soportado, se usará el idioma por defecto.
2. **Clave de traducción faltante**: Si falta una traducción, se mostrará el texto por defecto y se registrará una advertencia en la consola.
3. **Error al cargar el header**: Si hay un error al cargar el header, se intentará continuar con la funcionalidad básica.

## Mejoras Futuras

1. **Carga bajo demanda**: Cargar las traducciones solo cuando sean necesarias para mejorar el rendimiento.
2. **Soporte para RTL**: Añadir soporte para idiomas de derecha a izquierda.
3. **Sistema de caché**: Implementar caché para las traducciones cargadas.
4. **Interfaz de administración**: Crear un panel para gestionar las traducciones sin modificar el código.

## Solución de Problemas

### Los botones de idioma no funcionan
1. Verifica que el archivo `translations.js` esté cargado correctamente.
2. Revisa la consola del navegador en busca de errores.
3. Asegúrate de que los botones tengan la clase `language-flag` y el atributo `data-lang`.

### Las traducciones no se actualizan
1. Verifica que las claves en el HTML coincidan con las del archivo de traducciones.
2. Asegúrate de que el idioma seleccionado esté soportado en `translations.js`.
3. Verifica que no haya errores de JavaScript en la consola.

### El idioma no se guarda al recargar la página
1. Verifica que `localStorage` esté disponible en el navegador.
2. Asegúrate de que el idioma se esté guardando correctamente en `localStorage`.

## Consideraciones de Rendimiento

1. **Carga asíncrona**: Los componentes se cargan de forma asíncrona para no bloquear la renderización de la página.
2. **Actualización selectiva**: Solo se actualizan los elementos que necesitan cambiar cuando se cambia el idioma.
3. **Uso de eventos personalizados**: Se utilizan eventos personalizados para notificar a otros componentes sobre los cambios de idioma.

## Convenciones de Código

1. **Nombres de variables**: Usar nombres descriptivos en inglés.
2. **Comentarios**: Documentar funciones complejas y secciones importantes del código.
3. **Manejo de errores**: Incluir manejo de errores en todas las operaciones asíncronas.
4. **Logging**: Usar `console.log` para depuración, con prefijos claros para identificar el origen del mensaje.

---

Esta guía debe mantenerse actualizada a medida que se realicen cambios en el sistema de traducción. Cualquier modificación en la estructura o comportamiento del sistema debe reflejarse en este documento.
