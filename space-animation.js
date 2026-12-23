// Starfield for the homepage hero, drawn on a plain 2D canvas
(() => {
    const container = document.getElementById("space-animation");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.style.display = "block";
    container.prepend(canvas);

    const STAR_COUNT = 900;
    const NEAR = 200;
    const FAR = 1000;
    const SPREAD = 1000;
    const SPEED = 1.1; // distance per frame at 60fps
    const FOV = (75 * Math.PI) / 180;

    let width, height, focal;
    let frame = null;
    let last = 0;

    // Wide heroes get a wider field, so the stars reach both edges
    const spreadX = () => (Math.random() - 0.5) * SPREAD * Math.max(1, container.offsetWidth / container.offsetHeight / 1.6);
    const spread = () => (Math.random() - 0.5) * SPREAD;
    const depth = () => NEAR + Math.random() * (FAR - NEAR);

    const stars = Array.from({ length: STAR_COUNT }, () => ({
        x: spreadX(), y: spread(), z: depth(), opacity: Math.random()
    }));

    function newShootingStar() {
        const angle = Math.random() * Math.PI * 2;
        const length = 50 + Math.random() * 100;
        const x = spreadX();
        const y = spread();
        return {
            x, y, z: depth(),
            x2: x + Math.cos(angle) * length,
            y2: y + Math.sin(angle) * length,
            life: 1,
            decay: 0.02 + Math.random() * 0.03
        };
    }
    const shootingStars = Array.from({ length: 3 }, newShootingStar);

    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = container.offsetWidth;
        height = container.offsetHeight;
        focal = height / 2 / Math.tan(FOV / 2);
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(step) {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = ctx.strokeStyle = "#fff";

        for (const star of stars) {
            star.z -= SPEED * step;
            if (star.z < NEAR) {
                star.x = spreadX();
                star.y = spread();
                star.z = FAR;
            }
            star.opacity += (Math.random() - 0.5) * 0.1 * step;
            star.opacity = Math.max(0.2, Math.min(1, star.opacity));

            const scale = focal / star.z;
            ctx.globalAlpha = star.opacity;
            ctx.beginPath();
            ctx.arc(width / 2 + star.x * scale, height / 2 + star.y * scale, 300 / star.z, 0, Math.PI * 2);
            ctx.fill();
        }

        shootingStars.forEach((star, i) => {
            star.life -= star.decay * step;
            if (star.life <= 0) {
                shootingStars[i] = newShootingStar();
                return;
            }
            const scale = focal / star.z;
            ctx.globalAlpha = star.life;
            ctx.beginPath();
            ctx.moveTo(width / 2 + star.x * scale, height / 2 + star.y * scale);
            ctx.lineTo(width / 2 + star.x2 * scale, height / 2 + star.y2 * scale);
            ctx.stroke();
        });
    }

    function animate(now) {
        // Same speed on every refresh rate, no jump after a pause
        const step = last ? Math.min((now - last) / (1000 / 60), 3) : 1;
        last = now;
        draw(step);
        frame = requestAnimationFrame(animate);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    resize();
    draw(0);
    window.addEventListener("resize", () => {
        resize();
        draw(0);
    });

    // Only animate while the hero is on screen
    if (!reducedMotion) {
        new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            last = 0;
            if (entry.isIntersecting) frame = requestAnimationFrame(animate);
        }).observe(container);
    }
})();
