import React, { useEffect, useRef } from 'react';

export default function BackgroundParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Disable canvas particles on mobile and tablet to avoid GPU/CPU lag
    if (window.innerWidth < 1024) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 20;
    const mouse = { x: null, y: null, radius: 150 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 40;
        this.size = Math.random() * 8 + 6; // 6px to 14px (visible shapes)
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = -(Math.random() * 0.6 + 0.2); // float upwards
        
        // Sway math for wind drift
        this.swayAngle = Math.random() * Math.PI * 2;
        this.swaySpeed = Math.random() * 0.02 + 0.01;
        this.swayAmplitude = Math.random() * 1.2 + 0.4;
        
        // Colors: Autumn Gold, Crimson Rust, Amber Orange, or Light Cream
        const roll = Math.random();
        if (roll < 0.35) {
          this.color = 'rgba(212, 110, 43, 0.28)'; // Amber / Burnt Orange
        } else if (roll < 0.65) {
          this.color = 'rgba(168, 50, 45, 0.24)';  // Rust / Deep Maroon
        } else if (roll < 0.85) {
          this.color = 'rgba(196, 154, 88, 0.26)';  // Muted Gold / Ochre
        } else {
          this.color = 'rgba(239, 230, 216, 0.18)';   // Warm Cream
        }
        
        // Parallax depth factor
        this.depth = Math.random() * 0.8 + 0.25;
        
        // Shape: 0 = full flower, 1 = single petal, 2 = 4-petal blossom
        this.shape = Math.floor(Math.random() * 3);
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.015 - 0.0075;
      }

      update() {
        // Normal floating movement + wind sway
        this.y += this.speedY * this.depth;
        this.swayAngle += this.swaySpeed;
        this.x += (this.speedX + Math.sin(this.swayAngle) * this.swayAmplitude) * this.depth;
        this.angle += this.spin;

        // Mouse avoidance/wind effect
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            // Push particles gently away from the mouse
            this.x += (dx / distance) * force * 2;
            this.y += (dy / distance) * force * 2;
          }
        }

        // Boundary checks
        if (this.y < -40 || this.x < -40 || this.x > canvas.width + 40) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = this.color;
        
        // Render botanical shapes
        if (this.shape === 0) {
          // Maple-like 3-Lobed Leaf (Autumn foliage)
          ctx.beginPath();
          ctx.ellipse(0, -this.size * 0.4, this.size * 0.4, this.size * 0.9, 0, 0, Math.PI * 2);
          ctx.ellipse(-this.size * 0.55, 0, this.size * 0.4, this.size * 0.65, Math.PI / 4, 0, Math.PI * 2);
          ctx.ellipse(this.size * 0.55, 0, this.size * 0.4, this.size * 0.65, -Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
          // Leaf stem
          ctx.beginPath();
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 1.2;
          ctx.moveTo(0, this.size * 0.2);
          ctx.lineTo(0, this.size * 1.1);
          ctx.stroke();
        } else if (this.shape === 1) {
          // Classic Falling Ash/Birch Leaf
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size * 1.4, this.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // Leaf Vein Line
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = 1;
          ctx.moveTo(-this.size * 1.4, 0);
          ctx.lineTo(this.size * 1.4, 0);
          ctx.stroke();
        } else {
          // Chrysanthemum / Autumn Aster Blossom (dense petals)
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            ctx.rotate(Math.PI / 4);
            ctx.ellipse(this.size * 0.7, 0, this.size * 0.7, this.size * 0.18, 0, 0, Math.PI * 2);
          }
          ctx.fill();
          
          // Autumn flower center
          ctx.beginPath();
          ctx.fillStyle = 'rgba(212, 110, 43, 0.55)'; // Deep orange center
          ctx.arc(0, 0, this.size * 0.26, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-30"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
