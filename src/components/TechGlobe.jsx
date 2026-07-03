import React, { useRef, useEffect, useState } from 'react';

export default function TechGlobe({ isColorful }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0.2, y: 0.5 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Generate 3D points on a sphere using Fibonacci sphere algorithm
  const globeRadius = 140;
  const numPoints = 700;
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const goldenAngle = 2 * Math.PI * (1 - 1 / goldenRatio);
  
  const points = [];
  for (let i = 0; i < numPoints; i++) {
    const y = 1 - (i / (numPoints - 1)) * 2; // y goes from 1 to -1
    const radiusAtY = Math.sqrt(1 - y * y); // radius of circle at y
    const theta = goldenAngle * i; // golden angle increment
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    
    points.push({
      x: x * globeRadius,
      y: y * globeRadius,
      z: z * globeRadius
    });
  }

  // Predefined city coordinates (latitude/longitude approximated to 3D)
  const cities = [
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Delhi', lat: 28.6139, lon: 77.2090 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'São Paulo', lat: -23.5505, lon: -46.6333 },
    { name: 'Moscow', lat: 55.7558, lon: 37.6173 }
  ].map(city => {
    const phi = (90 - city.lat) * (Math.PI / 180);
    const theta = (city.lon + 180) * (Math.PI / 180);
    return {
      name: city.name,
      x: globeRadius * Math.sin(phi) * Math.cos(theta),
      y: globeRadius * Math.cos(phi),
      z: globeRadius * Math.sin(phi) * Math.sin(theta)
    };
  });

  // Create connections (arcs) between some cities
  const connections = [
    [0, 1], // London to Delhi
    [1, 2], // Delhi to Singapore
    [0, 3], // London to São Paulo
    [4, 1]  // Moscow to Delhi
  ];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setRotation(prev => ({
      x: prev.x + dy * 0.005,
      y: prev.y + dx * 0.005
    }));
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let autoRot = 0;

    const resize = () => {
      if (containerRef.current) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = 380;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;
      const d = 500; // perspective

      const rotX = rotation.x;
      const rotY = rotation.y + (isDragging ? 0 : autoRot);
      autoRot += 0.002; // Auto rotate globe slowly

      // 3D rotation projection helper
      const project = (pt) => {
        // Rotate Y
        let x1 = pt.x * Math.cos(rotY) - pt.z * Math.sin(rotY);
        let z1 = pt.x * Math.sin(rotY) + pt.z * Math.cos(rotY);
        
        // Rotate X
        let y2 = pt.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = pt.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        const scale = d / (d + z2);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale: scale
        };
      };

      // Project points
      const projectedPoints = points.map(pt => project(pt));

      // Draw background dots (z > 0)
      ctx.fillStyle = isColorful ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.1)';
      projectedPoints.forEach(pt => {
        if (pt.z > 0) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw projected city connections (arcs)
      ctx.strokeStyle = isColorful ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      connections.forEach(([i, j]) => {
        const c1 = cities[i];
        const c2 = cities[j];
        
        const p1 = project(c1);
        const p2 = project(c2);

        // Render connection arc if both points are not too deep
        if (p1.z < 50 && p2.z < 50) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          // Quadratic curve for 3D curved arc effect
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2 - 20; 
          ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
          ctx.stroke();
        }
      });

      // Draw foreground dots (z <= 0)
      projectedPoints.forEach(pt => {
        if (pt.z <= 0) {
          // Fade points based on depth z
          const alpha = 1 - (pt.z / -globeRadius);
          ctx.fillStyle = isColorful 
            ? `rgba(56, 189, 248, ${alpha * 0.7})` 
            : `rgba(255, 255, 255, ${alpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw cities & text labels
      cities.forEach(city => {
        const p = project(city);
        
        // Only draw label and point if city is on the visible front hemisphere
        if (p.z < 0) {
          const alpha = 1 - (p.z / -globeRadius);

          // Draw city dot
          ctx.fillStyle = isColorful ? '#fb923c' : '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();

          // Outer pulse ring
          ctx.strokeStyle = isColorful ? 'rgba(251, 146, 60, 0.4)' : 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 + Math.sin(Date.now() * 0.005) * 2, 0, Math.PI * 2);
          ctx.stroke();

          // Draw city label text (using Merriweather or sans)
          ctx.fillStyle = isColorful ? 'rgba(255, 255, 255, 0.85)' : 'rgba(226, 232, 240, 0.7)';
          ctx.font = '8px sans-serif';
          ctx.fillText(city.name, p.x + 8, p.y + 3);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [rotation, isDragging, isColorful]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[380px] bg-transparent cursor-grab active:cursor-grabbing overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  );
}
