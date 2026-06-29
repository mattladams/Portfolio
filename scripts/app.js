function initTyping() {
    const texts = [
        "Computer Science Student",
        "Software Developer",
        "Building Scalable Systems",
        "Turning Ideas into Software"
    ];

    let index = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingElement = document.getElementById("typing");

    function type() {
        const currentText = texts[index];
    
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }
    
        typingElement.textContent = currentText.substring(0, charIndex);
    
        let speed = isDeleting ? 60 : 100;
    
        if (!isDeleting && charIndex === currentText.length) {
            speed = 1500;
            isDeleting = true;
        } 
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            index = (index + 1) % texts.length;
            speed = 300;
        }
    
        setTimeout(type, speed);
    }
    
    type();
}

function initParticles() {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    // set the canvas size when particles are first init, this fixes
    // bug where particles are oversized at first webpage loading and having to resize the
    // webpage to fix size of particles
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
        }
    
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
    
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
    
        draw() {
            ctx.fillStyle = "rgba(255,255,255,0.08)";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        for (let i = 0; i < 80; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    
        for (let p of particlesArray) {
            p.update();
            p.draw();
        }
    
        requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
}

function initNavbar() {
    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}

function initContact() {
    const form = document.querySelector("#contact form");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const honeypot = document.querySelector('input[name="_gotcha"]');

    if (!form) return;

    // Reset the form on page load
    window.addEventListener("pageshow", () => {
        form.reset();
    });

    let lastSubmitTime = 0;
    
    form.addEventListener("submit", (e) => {
        // Honeypot check
        if (honeypot.value !== "") {
            e.preventDefault();
            return;
        }

        // Message Length
        if (message.value.trim().length < 10) {
            e.preventDefault();
            alert("Message too short");
            return;
        }

        // Rate limiting
        const now = Date.now();

        if (now - lastSubmitTime < 5000) {
            e.preventDefault();
            alert("Please wait before sending another message.");
            return;
        }

        lastSubmitTime = now;
    });

}

document.addEventListener("DOMContentLoaded", () => {
    initTyping();
    initParticles();
    initNavbar();
    initContact();
});