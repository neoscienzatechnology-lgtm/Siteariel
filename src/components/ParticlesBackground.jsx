import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 110;
const LINK_DISTANCE = 140;
const MOUSE_INFLUENCE = 160;

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    size: Math.random() * 1.8 + 0.8
  };
}

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const particles = [];
    let animationFrameId = null;
    let lastTime = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let hasMouse = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const needed = Math.max(80, Math.floor((window.innerWidth * window.innerHeight) / 17000));
      while (particles.length < Math.min(PARTICLE_COUNT, needed)) {
        particles.push(createParticle(window.innerWidth, window.innerHeight));
      }
      if (particles.length > needed) {
        particles.length = needed;
      }
    };

    const onMouseMove = (event) => {
      hasMouse = true;
      targetMouseX = event.clientX;
      targetMouseY = event.clientY;
    };

    const onMouseLeave = () => {
      hasMouse = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseout", onMouseLeave);

    const animate = (time) => {
      const delta = Math.min((time - lastTime) / 16.67 || 1, 2);
      lastTime = time;

      if (hasMouse) {
        mouseX += (targetMouseX - mouseX) * 0.08;
        mouseY += (targetMouseY - mouseY) * 0.08;
      }

      ctx.fillStyle = "rgba(6, 8, 22, 0.24)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (hasMouse) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_INFLUENCE && dist > 0.1) {
            const force = (1 - dist / MOUSE_INFLUENCE) * 0.03;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx * delta;
        p.y += p.vy * delta;

        if (p.x < -15 || p.x > window.innerWidth + 15) p.vx *= -1;
        if (p.y < -15 || p.y > window.innerHeight + 15) p.vy *= -1;

        const parallaxX = hasMouse ? (mouseX - window.innerWidth / 2) * 0.004 : 0;
        const parallaxY = hasMouse ? (mouseY - window.innerHeight / 2) * 0.004 : 0;
        const drawX = p.x + parallaxX;
        const drawY = p.y + parallaxY;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167, 139, 250, 0.95)";
        ctx.shadowColor = "rgba(147, 51, 234, 0.95)";
        ctx.shadowBlur = 18;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < LINK_DISTANCE) {
            const alpha = 1 - dist / LINK_DISTANCE;
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(p2.x + parallaxX, p2.y + parallaxY);
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    animationFrameId = window.requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
