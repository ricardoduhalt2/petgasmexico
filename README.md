# 🚀 PETGAS MÉXICO - Plataforma Web Avanzada

## 🌟 Descripción
Sitio web corporativo de PETGAS MÉXICO, pioneros en la transformación sostenible de residuos plásticos en combustibles limpios. Nuestra plataforma web combina diseño moderno con alto rendimiento para ofrecer una experiencia de usuario excepcional en dispositivos de escritorio, con redirección automática a la versión móvil cuando se accede desde dispositivos móviles o pantallas pequeñas.

## 📱 Redirección Móvil
- **Detección avanzada** de dispositivos móviles que combina User-Agent y tamaño de pantalla
- **Modal de confirmación** que pregunta al usuario si desea acceder a la versión móvil
- **Respeto a la preferencia del usuario** con almacenamiento local para recordar su elección
- **Versión móvil disponible en**: [https://petgasmobile.vercel.app/](https://petgasmobile.vercel.app/)
- **Umbral de pantalla**: Menos de 1024px de ancho se considera versión móvil
- **Experiencia mejorada** con animaciones suaves y diseño responsivo
- **Prevención de bucles** de redirección con verificación de hostname

## 📱 Experiencia de Usuario Móvil

### Flujo de Confirmación Móvil
1. **Detección Automática**: El sistema detecta si el usuario accede desde un dispositivo móvil o pantalla pequeña.
2. **Modal de Confirmación**: Se muestra un modal elegante que pregunta al usuario si desea acceder a la versión móvil.
3. **Opciones de Respuesta**:
   - **Sí, ir a móvil**: Redirige al usuario a la versión móvil del sitio.
   - **No, continuar en escritorio**: Permite al usuario seguir navegando en la versión de escritorio.
4. **Recordar Preferencia**: La elección del usuario se guarda en el almacenamiento local del navegador.

### Características del Modal
- **Diseño Responsivo**: Se adapta perfectamente a cualquier tamaño de pantalla.
- **Animaciones Suaves**: Transiciones fluidas para una experiencia de usuario agradable.
- **Fácil de Usar**: Botones grandes y fáciles de tocar en dispositivos táctiles.
- **Accesible**: Se puede cerrar tocando fuera del área de contenido.

### Ventajas
- **Control del Usuario**: Los usuarios tienen el control total sobre su experiencia de navegación.
- **Rendimiento Mejorado**: No se fuerza la redirección sin consentimiento.
- **Experiencia Personalizada**: Los usuarios pueden elegir qué versión prefieren usar.

## 🚀 Características Principales
- **Diseño Responsivo** - Adaptable a todos los dispositivos
- **Interfaz Moderna** - Con efectos visuales atractivos
- **Navegación Intuitiva** - Experiencia de usuario mejorada
- **Rendimiento Optimizado** - Carga rápida y eficiente
- **Seguridad Mejorada** - Protección de datos y privacidad
- **Chat en Vivo** - Botón flotante de WhatsApp con tooltip informativo

## 🌍 Sistema de Traducción

El sitio web cuenta con un sistema de traducción completo que soporta múltiples idiomas. Actualmente está disponible en español (es) e inglés (en).

### Características
- **Cambio de idioma en tiempo real** sin recargar la página
- **Detección automática** del idioma del navegador
- **Almacenamiento local** de la preferencia de idioma
- **Soporte para parámetros de URL** (ej: `?lang=en`)

### Cómo usar
1. **Cambiar idioma mediante la interfaz**:
   - Haz clic en las banderas en la esquina superior derecha
   - La selección se guarda automáticamente

2. **Forzar idioma mediante URL**:
   - Español: `tupagina.com/pagina?lang=es`
   - Inglés: `tupagina.com/page?lang=en`

3. **Añadir nuevas traducciones**:
   - Editar el archivo `js/translations.js`
   - Añadir nuevas claves tanto en español como en inglés
   - Usar el prefijo de sección (ej: 'team.', 'nav.', etc.)

### Estructura de traducciones
Las traducciones están organizadas por secciones para mejor mantenimiento:
- `nav.`: Navegación y menús
- `team.`: Página de equipo
- `fuels.`: Página de combustibles
- `common.`: Textos comunes en todo el sitio

## 🎨 Guía de Estilo
### Paleta de Colores
- Verde Principal: `#1a5f2f`
- Verde Secundario: `#2ecc71`
- Amarillo: `#f1c40f`
- Naranja: `#e67e22`
- Fondo Oscuro: `#0a1a1a`

### Tipografía
- Principal: 'Montserrat', sans-serif
- Secundaria: 'Open Sans', sans-serif

## 📐 Guía de Diseño: Tarjetas en 3 Columnas

### Estructura HTML Básica
```html
<div class="container">
    <div class="section-header">
        <h2 class="section-title">Título de la Sección</h2>
        <p class="section-description">Descripción opcional de la sección</p>
    </div>
    
    <div class="section-content">
        <div class="cards-grid">
            <!-- Tarjeta 1 -->
            <div class="card">
                <div class="card-content">
                    <div class="card-icon">
                        <i class="fas fa-icon"></i>
                    </div>
                    <h3>Título de la Tarjeta</h3>
                    <p>Contenido descriptivo de la tarjeta.</p>
                </div>
            </div>
            
            <!-- Repetir para más tarjetas -->
        </div>
    </div>
</div>

<!-- Incluir Font Awesome para los íconos -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

### Estilos CSS
```css
/* Contenedor principal */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Encabezado de sección */
.section-header {
    text-align: center;
    margin-bottom: 3rem;
    width: 100%;
    max-width: 900px;
    margin-left: auto;
    margin-right: auto;
}

.section-title {
    color: #0a4b2a;
    font-size: 2.2rem;
    margin: 0 0 1.5rem 0;
    position: relative;
    padding-bottom: 1rem;
}

.section-title:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #11914B, #7CDA24);
    border-radius: 2px;
}

.section-description {
    color: #4a6b57;
    font-size: 1.1rem;
    max-width: 800px;
    margin: 0 auto;
}

/* Grid de tarjetas */
.cards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    width: 100%;
}

/* Estilos de tarjeta individual */
.card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    overflow: hidden;
    transition: all 0.3s ease;
    border: 1px solid #e0f0e6;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
}

.card-icon {
    font-size: 2.5rem;
    color: #11914B;
    margin-bottom: 1rem;
}

.card h3 {
    color: #0a4b2a;
    margin: 0 0 1rem 0;
    font-size: 1.3rem;
}

.card p {
    color: #555;
    line-height: 1.6;
    margin: 0;
    flex-grow: 1;
}

/* Estilos responsivos */
@media (max-width: 1024px) {
    .cards-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .cards-grid {
        grid-template-columns: 1fr;
        max-width: 500px;
        margin: 0 auto;
    }
    
    .section-title {
        font-size: 1.8rem;
    }
}
```

### Características Clave
1. **Diseño Responsivo**: Se adapta automáticamente a 2 columnas en tablets y 1 columna en móviles.
2. **Altura Uniforme**: Todas las tarjetas en la misma fila tienen la misma altura.
3. **Efectos Visuales**: Transiciones suaves y sombras sutiles.
4. **Tipografía Clara**: Jerarquía visual clara con títulos y contenido legible.
5. **Íconos Personalizables**: Usa Font Awesome para íconos fácilmente personalizables.

### Cómo Usar
1. Copia la estructura HTML en tu archivo.
2. Añade los estilos CSS a tu hoja de estilos.
3. Personaliza los colores, fuentes y espaciados según tus necesidades.
4. Añade o elimina tarjetas según sea necesario.

---

## 🛠️ Últimas Actualizaciones (25/06/2025)

### Implementación de Redirección Móvil
- **Detección Mejorada** de dispositivos móviles
  - Verificación por User-Agent y tamaño de pantalla
  - Umbral configurable para diferentes tamaños de pantalla
  - Respuesta a eventos de redimensión de ventana
- **Optimización de Experiencia**
  - Redirección rápida y eficiente
  - Prevención de bucles de redirección
  - Mensajes de consola para depuración

### Actualizaciones Anteriores (19/06/2025)

### Implementación de Botón Flotante de WhatsApp
- **Funcionalidad de Chat en Vivo**
  - Botón flotante de WhatsApp posicionado en la esquina inferior izquierda
  - Tooltip informativo que se muestra al pasar el cursor
  - Diseño responsivo que se adapta a dispositivos móviles
  - Transiciones suaves para mejor experiencia de usuario
  - Integración directa con la aplicación de WhatsApp

### Optimización de la Interfaz de Usuario
- **Sección de Contacto Mejorada**
  - Rediseño del botón de contacto para que coincida con el estilo del menú
  - Implementación de gradiente animado en el botón principal
  - Mejora en la jerarquía visual de la sección
  - Ajuste de espaciados y tipografía para mejor legibilidad

### Mejoras en la Sección de Solución Integral
  - Reorganización de las tarjetas informativas
  - Implementación de desplazamiento horizontal en dispositivos móviles
  - Estilización personalizada de la barra de desplazamiento
  - Optimización del espaciado entre elementos

### Correcciones de Estilo
  - Unificación de estilos de botones en toda la plataforma
  - Ajuste de colores para mejor contraste y accesibilidad
  - Mejora en la consistencia visual de las secciones

### Cambios Técnicos
  - Optimización de estilos CSS para mejor rendimiento
  - Mejora en la estructura del HTML para mejor mantenimiento
  - Corrección de estilos en línea para mejor rendimiento

## 🛠️ Actualizaciones Anteriores (18/06/2025)

### Mejoras en el Diseño y Experiencia de Usuario
- **Sección Hero Mejorada**
  - Efecto 3D mejorado en el logo principal
  - Ajuste fino en la posición del fondo para mejor visualización
  - Efectos de iluminación y sombras mejorados
  - Optimización del espacio en dispositivos móviles

### Mejoras Técnicas
- **Sistema de Carga de Componentes**
  - Corrección en la ruta de carga del footer dinámico
  - Optimización del orden de carga de scripts
  - Mejora en el manejo de errores
  - Implementación de animaciones CSS más eficientes

### Sistema de Respaldo
- **Backup Automatizado**
  - Estructura de respaldo organizada por fechas
  - Documentación actualizada
  - Scripts de respaldo mejorados

### Backup y Mantenimiento
- **Sistema de Respaldo**
  - Creación de directorio de respaldo con fecha
  - Documentación de estructura de archivos actualizada
  - Mejora en la organización del código fuente

### Mejoras en la Interfaz
- **Header Moderno**
  - Barra de navegación con efecto vidrio esmerilado
  - Menú desplegable responsivo
  - Transiciones suaves en interacciones

### Optimizaciones de Rendimiento
- **Carga de Componentes**
  - Carga dinámica de elementos
  - Optimización de imágenes
  - Minificación de recursos

### Mejoras en la Experiencia de Usuario
- **Navegación Mejorada**
  - Efectos hover en botones
  - Retroalimentación visual en interacciones
  - Menú móvil optimizado

## 📂 Estructura del Proyecto
```
PETGAS/
├── css/                  # Hojas de estilo
├── js/                   # Scripts JavaScript
├── img/                  # Imágenes y recursos
├── components/           # Componentes reutilizables
├── index.html            # Página principal
└── README.md            # Documentación
```

## 📋 Últimas Actualizaciones (17/06/2025)

### Mejoras en la Estructura y Diseño
- **Sección "Crisis Climática"**
  - Eliminación de contenido duplicado en las tarjetas de estadísticas
  - Mejora en la organización visual de las tarjetas
  - Optimización del espacio y jerarquía de la información

- **Sección "Juntos Podemos Marcar la Diferencia"**
  - Nueva tarjeta de llamado a la acción
  - Diseño atractivo con gradiente sutil
  - Botón de acción destacado

- **Optimización de Código**
  - Eliminación de código redundante
  - Mejora en la estructura semántica
  - Optimización de estilos CSS

### Mejoras Técnicas
- **Estructura de Código**
  - Mejor organización del HTML para mayor mantenibilidad
  - Estilos inline consolidados para consistencia
  - Mejor documentación del código

- **Backup y Control de Versiones**
  - Sistema de respaldo automático implementado
  - Estructura de archivos optimizada
  - Documentación actualizada

## 🗂️ Estructura de Archivos

```
PETGAS/
├── components/          # Componentes reutilizables
│   ├── footer.html      # Pie de página (versión alternativa)
│   └── header.html     # Encabezado del sitio
├── css/                 # Hojas de estilo
│   ├── styles.css       # Estilos principales
│   ├── combustibles.css # Estilos específicos para combustibles
│   ├── contacto.css     # Estilos para contacto
│   ├── creditos.css     # Estilos para créditos
│   ├── equipo.css       # Estilos para equipo
│   └── maquinas.css     # Estilos para máquinas
├── img/                 # Recursos gráficos
│   ├── logo-footer.png  # Logo para el footer
│   ├── logoGlow.png     # Logo con efecto glow
│   └── PERSONAL.jpg     # Fotos del equipo
├── js/                  # Scripts JavaScript
│   ├── main.js          # Funcionalidades principales
│   ├── footer-loader.js # Carga dinámica del footer
│   └── load-components.js # Carga de componentes
├── footer.html          # Pie de página principal
├── index.html           # Página principal
├── index2.html          # Versión anterior de la página principal
└── ...                  # Otras páginas
```

## 📝 Formulario de Contacto

✅ **ESTADO: FUNCIONANDO CORRECTAMENTE EN PRODUCCIÓN** (Actualizado: 19/06/2025)

El formulario de contacto está completamente funcional y configurado correctamente en el servidor remoto. Utiliza PHPMailer para el envío de correos electrónicos y está integrado con el diseño del sitio.

### Características
- Validación de campos en tiempo real
- Diseño responsivo
- Retroalimentación visual al usuario
- Envío seguro de datos
- Protección contra spam

### Configuración Técnica
- **Backend**: PHP 8.1+
- **Librería de correo**: PHPMailer
- **Formato de respuesta**: JSON
- **Seguridad**: Validación de entrada, protección contra inyección, CORS configurado

### Credenciales SMTP
```
Servidor: mail.petgas.com.mx
Puerto: 465 (SSL)
Usuario: contacto@petgas.com.mx
```

### Solución de Problemas Comunes

#### 1. Error al Enviar el Correo
```
Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.
```
**Solución:**
- Verifica que el servidor SMTP esté en línea
- Revisa el archivo `php_errors.log` para más detalles
- Asegúrate de que las credenciales SMTP sean correctas

#### 2. Error de Validación
```
Error: Por favor completa todos los campos obligatorios.
```
**Solución:**
- Asegúrate de completar todos los campos marcados como obligatorios
- Verifica el formato del correo electrónico

#### 3. Problemas con CORS
```
Access to fetch at '...' from origin '...' has been blocked by CORS policy
```
**Solución:**
- Verifica que los encabezados CORS estén configurados correctamente en `contact.php`
- Asegúrate de que la URL del formulario coincida con el dominio configurado
   ```bash
   kill -9 <PID>
   ```
   o forzar el cierre de todos los servidores Python:
   ```bash
   pkill -f "python3 -m http.server 8000"
   ```

### Iniciar el Servidor de Desarrollo

Para probar localmente:

1. Usando PHP (recomendado para probar el formulario):
   ```bash
   php -S localhost:8000
   ```

2. O usando Python (solo para pruebas estáticas):
   ```bash
   python3 -m http.server 8000
   ```

### Archivos de Registro
- `php_errors.log`: Registra errores de PHP y depuración de PHPMailer
- Verifica este archivo si el formulario no funciona correctamente

## 📦 Archivos de Configuración

- `index.html`: Página principal con el diseño actualizado
- `footer.html`: Pie de página con el nuevo diseño y logos
- `css/styles.css`: Estilos principales actualizados
- `js/footer-loader.js`: Script para cargar dinámicamente el footer

## 🔄 Proceso de Actualización

1. **Actualización del Footer**:
   - Se rediseñó el footer para incluir un logo secundario
   - Se optimizó la estructura HTML para mejor mantenimiento
   - Se implementaron estilos responsivos

2. **Mejoras de Código**:
   - Código CSS optimizado y mejor organizado
   - Mejor manejo de imágenes y recursos estáticos
   - Actualización de la documentación

3. **Pruebas**:
   - Compatibilidad con navegadores modernos verificada
   - Diseño responsivo probado en múltiples dispositivos
   - Optimización de rendimiento implementada
```

## Características Principales

- **Diseño Responsivo**: Se adapta a diferentes tamaños de pantalla
- **Navegación Intuitiva**: Menú de navegación claro y accesible
- **Animaciones Modernas**: Efectos visuales atractivos
- **Optimización SEO**: Estructura semántica y metadatos optimizados
- **Rendimiento**: Carga rápida de recursos

## Tecnologías Utilizadas

- HTML5
- CSS3 (Flexbox, Grid, Animaciones)
- JavaScript (ES6+)
- Font Awesome (Iconos)
- Google Fonts (Tipografía)

## 📂 Respaldo del Proyecto

Se ha creado una copia de respaldo del proyecto en:
```
/home/rich/PETGAS/backups/2025-06-17_22-15-15/
```

Contenido del respaldo:
- Archivos HTML
- Carpeta CSS con estilos
- Carpeta JS con scripts
- Recursos de imágenes

## 🚀 Próximas Mejoras

- [x] Reorganización de la sección de Crisis Climática
- [x] Eliminación de contenido duplicado
- [ ] Optimización de imágenes
- [ ] Mejoras de accesibilidad
- [ ] Pruebas de rendimiento
- [ ] Implementación de animaciones adicionales

## Requisitos del Sistema

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Resolución mínima recomendada: 1280x720
- Conexión a Internet (para fuentes y recursos externos)

## Instalación

1. Clona el repositorio:
   ```
   git clone [URL_DEL_REPOSITORIO]
   ```

2. Abre el archivo `index.html` en tu navegador para ver el sitio web localmente.

## Personalización

### Colores Principales
- Verde PETGAS: `#11914b`
- Amarillo: `#FFD700`
- Verde Claro: `#32CD32`

### Fuentes
- Principal: 'Open Sans', sans-serif
- Tamaños de fuente responsivos para diferentes dispositivos

## Backup

Se ha creado una copia de seguridad de los archivos principales en:
```
/home/rich/petgasmexico/petgas-backup/backups/[FECHA]/
```

## Licencia

© 2025 PETGAS MÉXICO. Todos los derechos reservados.

## Contacto

Para más información, por favor contacta a:
- Email: info@petgasmexico.com
- Teléfono: [NÚMERO DE TELÉFONO]
