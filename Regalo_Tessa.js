const canvas = document.getElementById('florCanvas');
const ctx = canvas.getContext('2d');
const mensaje = document.getElementById('mensaje');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let alturaTallo = 0;
const alturaMaxima = canvas.height * 0.55;
const centroX = canvas.width / 2;
const baseY = canvas.height;
let petalosCaidos = [];

class Petalo {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 7 + 7;
        this.speed = Math.random() * 1.2 + 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.04 - 0.02;
    }
    update() {
        this.y += this.speed;
        this.x += Math.sin(this.y / 50) * 1.5;
        this.angle += this.spin;
    }
}

// NUEVA FUNCIÓN: Dibujo de pétalo realista con curvas complejas
function dibujarPetaloRealista(x, y, radio, angulo, capa) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angulo);
    
    // Color según la capa (interna o externa)
    const colorBase = capa === 'interna' ? '#043d72' : '#00a1f8';
    const colorBorde = capa === 'interna' ? '#053565' : '#098cfe';

    const gradiente = ctx.createRadialGradient(0, 0, radio * 0.2, 0, -radio, radio * 2);
    gradiente.addColorStop(0, colorBase);
    gradiente.addColorStop(1, colorBorde);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    // Lado izquierdo del pétalo con muesca superior
    ctx.bezierCurveTo(-radio * 1.2, -radio * 0.8, -radio * 1.8, -radio * 2.5, 0, -radio * 3);
    // Lado derecho simétrico
    ctx.bezierCurveTo(radio * 1.8, -radio * 2.5, radio * 1.2, -radio * 0.8, 0, 0);
    
    ctx.fillStyle = gradiente;
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.fill();
    ctx.restore();
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tallo
    ctx.beginPath();
    ctx.moveTo(centroX, baseY);
    ctx.quadraticCurveTo(centroX + 15, baseY - alturaTallo/2, centroX, baseY - alturaTallo);
    ctx.strokeStyle = "#1b5e20";
    ctx.lineWidth = 7;
    ctx.stroke();

    if (alturaTallo < alturaMaxima) {
        alturaTallo += 2.5;
        requestAnimationFrame(animar);
    } else {
        // Dibujar Capa Externa
        for (let i = 0; i < 8; i++) {
            dibujarPetaloRealista(centroX, baseY - alturaMaxima, 30, (i * Math.PI * 2) / 8, 'externa');
        }
        // Dibujar Capa Interna (rotada para cubrir huecos)
        for (let i = 0; i < 6; i++) {
            dibujarPetaloRealista(centroX, baseY - alturaMaxima, 20, (i * Math.PI * 2) / 6 + 0.5, 'interna');
        }
        
        // Centro detallado
        ctx.beginPath();
        ctx.arc(centroX, baseY - alturaMaxima, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#fbc02d";
        ctx.fill();

        // Mostrar texto
        mensaje.style.top = (baseY - alturaMaxima - 180) + "px";
        mensaje.classList.add('visible');

        // Lluvia de pétalos
        if (Math.random() < 0.05) petalosCaidos.push(new Petalo());
        petalosCaidos.forEach((p, idx) => {
            p.update();
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size/1.8, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#5608ddd9";
            ctx.fill();
            ctx.restore();
            if (p.y > canvas.height) petalosCaidos.splice(idx, 1);
        });
        requestAnimationFrame(animar);
    }
}

animar();