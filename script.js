/* ============================================================
   CONFIGURAÇÃO GLOBAL: ESPERA A PÁGINA CARREGAR 100%
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. MENU HAMBÚRGUER E SIDEBAR --- */
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            sidebar.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                sidebar.classList.remove('active');
            });
        });
    }

    /* --- 2. EFEITO DE DIGITAÇÃO (TYPEWRITER) --- */
    const typingElement = document.getElementById('typing-text');
    const textToType = "> init_project_TI.exe";
    let charIndex = 0;

    if (typingElement) {
        function typeWriter() {
            if (charIndex < textToType.length) {
                typingElement.innerHTML += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 70);
            }
        }
        typeWriter();
    }

    /* --- 3. ANIMAÇÃO DE APARECER AO ROLAR (FADE-IN) --- */
    const fadeElements = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => appearOnScroll.observe(el));

    /* --- 4. EFEITO MATRIX (BACKGROUND DO HEADER) --- */
    const matrixCanvas = document.getElementById('matrix');
    if (matrixCanvas) {
        const ctxM = matrixCanvas.getContext('2d');
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;

        const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン';
        const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const nums = '0123456789';
        const alphabet = katakana + latin + nums;
        const fontSize = 16;
        const columns = matrixCanvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawMatrix() {
            ctxM.fillStyle = 'rgba(13, 17, 23, 0.05)';
            ctxM.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            ctxM.fillStyle = '#00ff00';
            ctxM.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctxM.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        setInterval(drawMatrix, 33);
    }

    /* --- 5. EFEITO DE PARTÍCULAS EM CONEXÃO (REDE) --- */
    const particleCanvas = document.getElementById('particles-bg');
    if (particleCanvas) {
        const ctxP = particleCanvas.getContext('2d');
        let particlesArray = [];
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;

        class Particle {
            constructor() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() * 1) - 0.5;
                this.speedY = (Math.random() * 1) - 0.5;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > particleCanvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > particleCanvas.height || this.y < 0) this.speedY = -this.speedY;
            }
            draw() {
                ctxP.fillStyle = 'rgba(0, 255, 0, 0.8)';
                ctxP.beginPath();
                ctxP.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctxP.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (particleCanvas.width * particleCanvas.height) / 12000;
            for (let i = 0; i < numberOfParticles; i++) particlesArray.push(new Particle());
        }

        function animateParticles() {
            ctxP.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            particlesArray.forEach(p => { p.update(); p.draw(); });
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        function connectParticles() {
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) ** 2) + ((particlesArray[a].y - particlesArray[b].y) ** 2);
                    if (distance < (particleCanvas.width / 7) * (particleCanvas.height / 7)) {
                        ctxP.strokeStyle = `rgba(0, 255, 0, ${1 - distance / 20000})`;
                        ctxP.lineWidth = 1;
                        ctxP.beginPath();
                        ctxP.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctxP.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctxP.stroke();
                    }
                }
            }
        }
        initParticles();
        animateParticles();
    }

    /* --- 6. SISTEMA DE DESLIGAMENTO (SHUTDOWN) --- */
    const shutdownBtn = document.getElementById('shutdown-btn');
    const overlay = document.getElementById('terminal-overlay');
    const terminalText = document.getElementById('terminal-text');

    if (shutdownBtn && overlay && terminalText) {
        const lines = [
            "> Inicializando protocolo de saída...",
            "> Finalizando processos em background...",
            "> Limpando logs de sessão...",
            "> Desconectando do servidor local...",
            "> Hardware em modo standby...",
            "> Conexão encerrada com sucesso. _"
        ];
        const fraseFinal = "Obrigado pela atenção! 👋";

        shutdownBtn.addEventListener('click', () => {
            overlay.classList.remove('hidden');
            let i = 0;

            function printLine() {
                if (i < lines.length) {
                    terminalText.innerHTML += `<p style="margin-bottom: 10px; color: #00ff00; font-family: monospace;">${lines[i]}</p>`;
                    i++;
                    setTimeout(printLine, 500);
                } else {
                    setTimeout(() => {
                        terminalText.style.transition = "opacity 1s";
                        terminalText.style.opacity = "0";
                        setTimeout(() => {
                            terminalText.style.textAlign = "center";
                            terminalText.innerHTML = `<h2 class="final-impact">${fraseFinal}</h2>`;
                            terminalText.style.opacity = "1";
                        }, 1000);
                    }, 1200);
                }
            }
            printLine();
        });
    }
});