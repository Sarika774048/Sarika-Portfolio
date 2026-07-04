import React, { useEffect, useRef } from 'react';

export default function NeuralBackground({ isColorful }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 150 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.baseSize = Math.random() * 1.5 + 1;
        this.size = this.baseSize;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce at boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Mouse gravity pull interaction
        const mouse = mouseRef.current;
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            // Faint pull towards cursor
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 0.8;
            this.y += (dy / dist) * force * 0.8;
            this.size = this.baseSize * (1 + force * 0.8);
          } else {
            this.size = this.baseSize;
          }
        } else {
          this.size = this.baseSize;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (isColorful) {
          // Dynamic gradient glow in colorful mode
          ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        }
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const densityMultiplier = window.innerWidth < 768 ? 0.04 : 0.07;
      const particleCount = Math.floor((canvas.width * canvas.height) / 9000 * densityMultiplier);
      
      for (let i = 0; i < Math.min(particleCount, 120); i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    };

    const drawConnections = () => {
      const maxDistance = 115;
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            const alpha = (maxDistance - dist) / maxDistance * 0.45;
            
            if (isColorful) {
              // Conic glowing neon line between nodes
              const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
              grad.addColorStop(0, `rgba(6, 182, 212, ${alpha})`); // Cyan
              grad.addColorStop(0.5, `rgba(168, 85, 247, ${alpha * 0.7})`); // Purple
              grad.addColorStop(1, `rgba(249, 115, 22, ${alpha})`); // Orange
              ctx.strokeStyle = grad;
            } else {
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.12})`;
            }
            
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw line from particle to mouse if close
        if (mouse.x !== null && mouse.y !== null) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            
            const alpha = (mouse.radius - dist) / mouse.radius * 0.35;
            ctx.strokeStyle = isColorful 
              ? `rgba(6, 182, 212, ${alpha})`
              : `rgba(255, 255, 255, ${alpha * 0.08})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw connective mesh lines
      drawConnections();

      animationFrameId = requestAnimationFrame(animate);
    };

    // Initialize
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    handleResize();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isColorful]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-[-1]" 
      style={{ opacity: isColorful ? 0.75 : 0.35 }}
    />
  );
}
