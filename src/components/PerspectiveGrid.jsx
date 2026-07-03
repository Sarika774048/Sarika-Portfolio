import React, { useRef, useEffect, useState } from 'react';

export default function PerspectiveGrid({ isColorful }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0.5, y: 0.5 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Icosahedron vertices (12 vertices, 30 edges)
  const phi = (1 + Math.sqrt(5)) / 2;
  const vertices = [
    { x: -1, y: phi, z: 0 },
    { x: 1, y: phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi },
    { x: 0, y: 1, z: phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 },
    { x: phi, y: 0, z: 1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z: 1 },
  ].map(v => {
    // Normalize and scale to radius 120
    const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    return {
      x: (v.x / len) * 110,
      y: (v.y / len) * 110,
      z: (v.z / len) * 110
    };
  });

  // Unique edges based on vertex distance
  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dx = vertices[i].x - vertices[j].x;
      const dy = vertices[i].y - vertices[j].y;
      const dz = vertices[i].z - vertices[j].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      // Icosahedron edges connect vertices that are at distance ~200 (derived from golden ratio)
      if (dist < 195 && dist > 180) {
        edges.push([i, j]);
      }
    }
  }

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
        canvas.height = 360;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2 + 10;
      const d = 400; // Camera distance / perspective index

      // Draw Grid / Vanishing Lines
      ctx.strokeStyle = isColorful ? 'rgba(56, 189, 248, 0.35)' : '#dfdcd5'; // --color-vellum or neon blue
      ctx.lineWidth = 0.5;

      // Draw vanishing points
      const vL = { x: 50, y: cy - 40 };
      const vR = { x: width - 50, y: cy - 40 };

      // Ground plane grid lines
      const gridCount = 20;
      for (let i = 0; i <= gridCount; i++) {
        // Left vanishing lines
        ctx.beginPath();
        ctx.moveTo(vL.x, vL.y);
        ctx.lineTo(width, cy + (i - gridCount / 2) * 20);
        ctx.stroke();

        // Right vanishing lines
        ctx.beginPath();
        ctx.moveTo(vR.x, vR.y);
        ctx.lineTo(0, cy + (i - gridCount / 2) * 20);
        ctx.stroke();
      }

      // Horizon line
      ctx.beginPath();
      ctx.strokeStyle = isColorful ? '#fb923c' : '#808080'; // --color-ash or neon orange
      ctx.moveTo(0, cy - 40);
      ctx.lineTo(width, cy - 40);
      ctx.stroke();

      // Labeling points like an antique sketch
      ctx.fillStyle = isColorful ? '#e2e8f0' : '#595855'; // --color-graphite or light text
      ctx.font = 'italic 10px serif';
      ctx.fillText('v1', vL.x, vL.y - 5);
      ctx.fillText('v2', vR.x, vR.y - 5);
      ctx.fillText('prospettiva linearis', cx - 40, cy - 50);

      // Rotate shape
      const rotX = rotation.x;
      const rotY = rotation.y + (isDragging ? 0 : autoRot);
      autoRot += 0.003; // Auto slow rotation

      // Project vertices
      const projected = vertices.map(v => {
        // Rotate Y
        let x1 = v.x * Math.cos(rotY) - v.z * Math.sin(rotY);
        let z1 = v.x * Math.sin(rotY) + v.z * Math.cos(rotY);
        
        // Rotate X
        let y2 = v.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = v.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        // Perspective Projection
        const scale = d / (d + z2);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2
        };
      });

      // Draw background edges (darker/thinner for depth)
      edges.forEach(([p1, p2]) => {
        const v1 = projected[p1];
        const v2 = projected[p2];
        const avgZ = (v1.z + v2.z) / 2;

        if (avgZ > 0) { // Sits in the back
          ctx.beginPath();
          ctx.strokeStyle = isColorful ? 'rgba(56, 189, 248, 0.2)' : '#595855'; // Darker gray or dark cyan
          ctx.lineWidth = 0.5;
          ctx.moveTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.stroke();
        }
      });

      // Draw foreground edges
      edges.forEach(([p1, p2]) => {
        const v1 = projected[p1];
        const v2 = projected[p2];
        const avgZ = (v1.z + v2.z) / 2;

        if (avgZ <= 0) { // Sits in the front
          ctx.beginPath();
          ctx.strokeStyle = isColorful ? '#38bdf8' : '#ffffff'; // White/Paper or neon cyan
          ctx.lineWidth = isColorful ? 1.5 : 1.2;
          ctx.moveTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.stroke();

          // Draw small joints
          ctx.fillStyle = isColorful ? '#fb923c' : '#e7e5e4'; // Bone or neon orange joint
          ctx.beginPath();
          ctx.arc(v1.x, v1.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Connect vertex nodes to vanishing points with fine styling
      ctx.strokeStyle = isColorful ? 'rgba(56, 189, 248, 0.15)' : 'rgba(223, 220, 213, 0.2)'; // Faint lines
      ctx.lineWidth = 0.3;
      [0, 5, 10].forEach(idx => {
        const pt = projected[idx];
        ctx.beginPath();
        ctx.moveTo(vL.x, vL.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(vR.x, vR.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [rotation, isDragging]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[360px] border border-[var(--color-vellum)] bg-black cursor-grab active:cursor-grabbing overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      id="3d-perspective-canvas-container"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
      <div className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)]">
        EXHIBIT 04: Perspective Study (Interactive Dodecahedron)
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[9px] text-[var(--color-ash)]">
        [CLICK & DRAG TO ROTATE]
      </div>
    </div>
  );
}
