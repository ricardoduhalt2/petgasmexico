class Particle {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = options.size || Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = options.color || `rgba(46, 204, 113, ${Math.random() * 0.5 + 0.1})`;
        this.density = Math.random() * 10 + 10;
    }

    update() {
        // Movimiento con efecto de flotación
        this.x += this.speedX * 0.2;
        this.y += this.speedY * 0.2;

        // Rebotar en los bordes
        if (this.x < 0 || this.x > this.canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.speedY *= -1;

        // Movimiento orgánico con ruido
        this.speedX += (Math.random() - 0.5) * 0.1;
        this.speedY += (Math.random() - 0.5) * 0.1;

        // Limitar la velocidad
        const maxSpeed = 1;
        const speed = Math.sqrt(this.speedX * this.speedX + this.speedY * this.speedY);
        if (speed > maxSpeed) {
            this.speedX = (this.speedX / speed) * maxSpeed;
            this.speedY = (this.speedY / speed) * maxSpeed;
        }
    }

    draw() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();
        
        // Efecto de brillo
        const gradient = this.ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'transparent');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
    }
}

class LiquidParticles {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            particleCount: 30,
            colors: [
                'rgba(46, 204, 113, 0.8)',  // Verde esmeralda
                'rgba(241, 196, 15, 0.8)',  // Amarillo
                'rgba(26, 95, 47, 0.8)',    // Verde oscuro
                'rgba(230, 126, 34, 0.8)'   // Naranja
            ],
            ...options
        };
        
        this.init();
    }
    
    init() {
        // Crear canvas
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.style.position = 'relative';
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.container.prepend(this.canvas);
        
        // Ajustar tamaño del canvas
        this.resizeCanvas();
        
        // Crear partículas
        this.particles = [];
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push(new Particle(this.canvas, {
                size: Math.random() * 4 + 1,
                color: this.options.colors[Math.floor(Math.random() * this.options.colors.length)]
            }));
        }
        
        // Manejar redimensionamiento
        window.addEventListener('resize', this.resizeCanvas.bind(this));
        
        // Iniciar animación
        this.animate();
    }
    
    resizeCanvas() {
        // Obtener dimensiones del contenedor
        const rect = this.container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Actualizar tamaño de las partículas
        this.particles.forEach(particle => {
            if (particle.x > this.canvas.width) particle.x = this.canvas.width;
            if (particle.y > this.canvas.height) particle.y = this.canvas.height;
        });
    }
    
    connectParticles() {
        const maxDistance = 150;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    const opacity = 1 - (distance / maxDistance);
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(46, 204, 113, ${opacity * 0.3})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Actualizar y dibujar partículas
        this.particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Conectar partículas cercanas
        this.connectParticles();
        
        // Continuar la animación
        requestAnimationFrame(this.animate.bind(this));
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    // Crear canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'liquid-particles';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    header.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = header.offsetWidth;
    let height = header.offsetHeight;
    
    // Ajustar tamaño del canvas
    function resize() {
        width = header.offsetWidth;
        height = header.offsetHeight;
        canvas.width = width * 2; // Doble de resolución para pantallas retina
        canvas.height = height * 2;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.scale(2, 2); // Escalar para pantallas retina
    }
    
    // Configuración de partículas (burbujas/aceite)
    const particles = [];
    const particleCount = 15; // Menos partículas para mejor rendimiento
    const colors = [
        'rgba(255, 255, 255, 0.8)',  // Blanco brillante
        'rgba(200, 255, 200, 0.7)',  // Verde muy claro
        'rgba(255, 255, 200, 0.7)',  // Amarillo claro
        'rgba(255, 220, 180, 0.7)'   // Naranja muy claro
    ];
    
    // Crear partículas
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const size = Math.random() * 10 + 5; // Tamaño entre 5 y 15px
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: size,
            baseSize: size,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: (Math.random() - 0.5) * 0.3, // Movimiento más lento
            speedY: (Math.random() - 0.5) * 0.3,
            angle: Math.random() * Math.PI * 2,
            speedRotation: (Math.random() - 0.5) * 0.02, // Rotación lenta
            timeOffset: Math.random() * Math.PI * 2 // Desfase para la animación
        });
    }
    
    // Tiempo para animación
    let time = 0;
    
    // Función de animación
    function animate() {
        // Limpiar con un fondo semi-transparente para efecto de rastro suave
        ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
        ctx.fillRect(0, 0, width, height);
        
        // Actualizar tiempo
        time += 0.01;
        
        // Actualizar y dibujar partículas
        particles.forEach(particle => {
            // Mover partícula
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.angle += particle.speedRotation;
            
            // Efecto de flotación suave
            particle.y += Math.sin(time + particle.timeOffset) * 0.1;
            
            // Cambio de tamaño sutil
            particle.size = particle.baseSize + Math.sin(time * 2 + particle.timeOffset) * 1;
            
            // Rebotar en los bordes
            if (particle.x < -particle.size) particle.x = width + particle.size;
            if (particle.x > width + particle.size) particle.x = -particle.size;
            if (particle.y < -particle.size) particle.y = height + particle.size;
            if (particle.y > height + particle.size) particle.y = -particle.size;
            
            // Dibujar burbuja con efecto 3D
            const gradient = ctx.createRadialGradient(
                particle.x, particle.y - particle.size * 0.3, 0,
                particle.x, particle.y, particle.size * 1.2
            );
            
            // Ajustar colores para efecto de aceite/burbuja
            gradient.addColorStop(0, particle.color);
            gradient.addColorStop(0.7, particle.color.replace('0.7', '0.4'));
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            // Dibujar burbuja principal
            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.angle);
            
            // Forma ovalada para efecto de gota de aceite
            ctx.beginPath();
            ctx.ellipse(0, 0, particle.size, particle.size * 0.7, 0, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Destello de luz
            const highlightGradient = ctx.createRadialGradient(
                -particle.size * 0.3, -particle.size * 0.3, 0,
                -particle.size * 0.3, -particle.size * 0.3, particle.size * 0.5
            );
            highlightGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
            highlightGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.beginPath();
            ctx.arc(-particle.size * 0.3, -particle.size * 0.3, particle.size * 0.5, 0, Math.PI * 2);
            ctx.fillStyle = highlightGradient;
            ctx.fill();
            
            ctx.restore();
        });
        
        requestAnimationFrame(animate);
    }
    
    // Inicializar
    resize();
    window.addEventListener('resize', resize);
    animate();
});
