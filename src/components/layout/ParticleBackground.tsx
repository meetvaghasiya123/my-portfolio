"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const particles: Particle[] = [];
    const connectionDistance = 130;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let reducedMotion = motionQuery.matches;

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      createParticles();
      drawParticles();
    };

    const createParticles = () => {
      particles.length = 0;

      const particleCount = Math.min(Math.floor((width * height) / 18000), 85);

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.45 + 0.15,
        });
      }
    };

    const drawParticles = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
          }
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

        context.fillStyle = `rgba(96, 165, 250, ${particle.alpha})`;
        context.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const first = particles[i];
          const second = particles[j];

          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.13;

            context.beginPath();
            context.moveTo(first.x, first.y);
            context.lineTo(second.x, second.y);

            context.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }
    };

    const stopAnimation = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const animate = () => {
      if (!isVisible || reducedMotion) return;

      drawParticles();

      animationFrame = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      stopAnimation();

      if (!reducedMotion && isVisible) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      resizeCanvas();
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;

      if (reducedMotion) {
        stopAnimation();
        drawParticles();
      } else {
        startAnimation();
      }
    };

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";

      if (isVisible) {
        drawParticles();
        startAnimation();
      } else {
        stopAnimation();
      }
    };

    // Initial setup
    resizeCanvas();

    if (reducedMotion) {
      drawParticles();
    } else {
      startAnimation();
    }

    // Event listeners
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    motionQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopAnimation();

      window.removeEventListener("resize", handleResize);

      document.removeEventListener("visibilitychange", handleVisibilityChange);

      motionQuery.removeEventListener("change", handleMotionPreferenceChange);

      context.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      role="presentation"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
