# Guía para Emular el Efecto de Logo Realista 3D

El efecto de logo realista que se encuentra en la sección "Hero" de `index.html` se logra mediante una combinación de estructura HTML y animaciones CSS. A continuación, se detallan los componentes clave y cómo puedes emularlo en otro proyecto.

## 1. Estructura HTML

El efecto se basa en un contenedor principal (`logo-3d-container`) que utiliza propiedades 3D de CSS (`perspective`, `transform-style: preserve-3d`). Dentro de este, hay varias capas (`div` anidados) que representan el frente del logo, efectos de profundidad, resplandor, destellos y puntos de luz.

Copia el siguiente bloque HTML y pégalo en la sección de tu proyecto donde desees que aparezca el logo. Asegúrate de que la ruta de la imagen `img/logoGlow.png` sea correcta en tu nuevo proyecto.

```html
<div class="logo-3d-container" style="margin: 0 auto 10px; width: 160px; height: 160px; position: relative; perspective: 1000px;">
    <div style="width: 100%; height: 100%; position: relative; transform-style: preserve-3d; animation: float3d 6s ease-in-out infinite;">
        <!-- Frente del logo con efecto 3D -->
        <div style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; transform: translateZ(20px);">
            <img src="img/logoGlow.png" alt="PETGAS Logo" style="width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 0 5px rgba(17, 145, 75, 0.6));">
        </div>
        
        <!-- Efecto de profundidad 3D -->
        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; transform: translateZ(0px);">
            <!-- Resplandor interno sutil -->
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(circle, rgba(17,145,75,0.6) 0%, rgba(17,145,75,0.2) 60%, rgba(0,0,0,0) 80%); filter: blur(8px); animation: pulse 4s infinite alternate; z-index: 1; opacity: 0.8;"></div>
            
            <!-- Efecto de borde sutil -->
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; box-shadow: 0 0 15px 3px rgba(17, 145, 75, 0.3);"></div>
            
            <!-- Destellos dinámicos más sutiles -->
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; z-index: 2; opacity: 0.7;">
                <div style="position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%); transform: rotate(30deg); animation: shine 8s linear infinite; filter: blur(1px);"></div>
            </div>
            
            <!-- Puntos de luz más sutiles -->
            <div style="position: absolute; top: 20%; left: 20%; width: 10px; height: 10px; background: rgba(255, 255, 255, 0.8); border-radius: 50%; filter: blur(1.5px); animation: twinkle 4s infinite alternate; z-index: 3; box-shadow: 0 0 5px 1px rgba(255, 255, 255, 0.4);"></div>
            <div style="position: absolute; bottom: 30%; right: 25%; width: 6px; height: 6px; background: rgba(255, 255, 255, 0.7); border-radius: 50%; filter: blur(1px); animation: twinkle 5s 1s infinite alternate; z-index: 3; box-shadow: 0 0 4px 1px rgba(255, 255, 255, 0.3);"></div>
            
            <!-- Reflejo de luz superior más sutil -->
            <div style="position: absolute; top: 10%; left: 20%; width: 60%; height: 30%; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%); transform: rotate(20deg); filter: blur(3px); opacity: 0.6;"></div>
        </div>
    </div>
    
    <!-- Sombra proyectada más sutil -->
    <div style="position: absolute; bottom: -15px; left: 15%; width: 70%; height: 15px; background: radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 80%); filter: blur(4px); border-radius: 50%; animation: shadowPulse 6s ease-in-out infinite; z-index: -1; opacity: 0.8;"></div>
```

## 2. Estilos CSS (Keyframes)

Las animaciones son cruciales para el efecto 3D. Copia el siguiente bloque de estilos CSS y pégalo en tu archivo CSS principal o dentro de una etiqueta `<style>` en tu HTML (preferiblemente en el `<head>` o cerca del elemento del logo para mantenerlo encapsulado).

```css
<style>
    @keyframes float3d {
        0%, 100% { 
            transform: translateY(0) translateZ(0) rotateX(0deg) rotateY(0deg);
            filter: drop-shadow(0 5px 15px rgba(0,0,0,0.3));
        }
        50% { 
            transform: translateY(-15px) translateZ(10px) rotateX(5deg) rotateY(5deg);
            filter: drop-shadow(0 20px 30px rgba(0,0,0,0.4));
        }
    }
    @keyframes shine {
        0% { transform: translateX(-100%) rotate(30deg); }
        100% { transform: translateX(100%) rotate(30deg); }
    }
    @keyframes twinkle {
        0%, 100% { 
            opacity: 0.4; 
            transform: scale(0.9); 
            box-shadow: 0 0 5px 1px rgba(255, 255, 255, 0.5);
        }
        50% { 
            opacity: 1; 
            transform: scale(1.1);
            box-shadow: 0 0 15px 3px rgba(255, 255, 255, 0.9);
        }
    }
    @keyframes shadowPulse {
        0%, 100% { 
            transform: scale(0.9);
            opacity: 0.7;
        }
        50% { 
            transform: scale(1.1);
            opacity: 0.4;
        }
    }
    @keyframes pulse {
        0% { 
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.7;
        }
        100% { 
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 1;
        }
    }
</style>
```

## 3. Imagen del Logo

La imagen utilizada en el proyecto original es `img/logoGlow.png`. Para que el efecto funcione correctamente, necesitarás una imagen de tu propio logo. Se recomienda que sea un archivo PNG con transparencia para que los efectos de resplandor y sombra se apliquen correctamente.

Asegúrate de colocar tu imagen en la ruta `img/logoGlow.png` o actualiza la ruta en el código HTML (`<img src="tu/ruta/a/logo.png" ...>`).

## Consideraciones Adicionales

*   **Rutas de Archivos:** Verifica que las rutas a las imágenes (`img/logoGlow.png`) sean correctas en tu nuevo proyecto.
*   **Estilos Existentes:** Si tu proyecto ya tiene estilos CSS globales, asegúrate de que no haya conflictos con los estilos `position`, `transform`, `filter`, `box-shadow`, `border-radius`, `background`, `opacity`, `z-index`, `overflow` y `perspective` aplicados a los elementos del logo.
*   **Personalización:** Puedes ajustar los valores en los `@keyframes` (como `translateY`, `rotateX`, `filter`, `opacity`, `duration`) para modificar la intensidad y velocidad de las animaciones según tus preferencias.
