import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Wifi, Radio, RefreshCw } from 'lucide-react';

interface TechVideoBackgroundProps {
  selectedVideoIndex: number;
  isVideoEnabled: boolean;
  isPlaying: boolean;
}

export const VIDEO_SOURCES = [
  {
    id: 'chips-lora-simulation',
    title: 'Red LoRaWAN & Microchips IoT (Generado 60FPS)',
    type: 'canvas',
    url: ''
  },
  {
    id: 'tech-circuit-1',
    title: 'Circuito Electrónico & Fibra Óptica (Video HD)',
    type: 'video',
    url: 'https://cdn.pixabay.com/video/2020/05/25/40156-425023192_large.mp4'
  },
  {
    id: 'tech-servers',
    title: 'Centro de Datos & Telemetría (Video HD)',
    type: 'video',
    url: 'https://cdn.pixabay.com/video/2019/04/23/23011-332483100_large.mp4'
  },
  {
    id: 'industrial-energy',
    title: 'Planta Energética & Automatización (Video HD)',
    type: 'video',
    url: 'https://cdn.pixabay.com/video/2021/08/04/83879-583856232_large.mp4'
  }
];

export const TechVideoBackground: React.FC<TechVideoBackgroundProps> = ({
  selectedVideoIndex,
  isVideoEnabled,
  isPlaying
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);

  const currentSource = VIDEO_SOURCES[selectedVideoIndex] || VIDEO_SOURCES[0];

  // Reset video error when source changes
  useEffect(() => {
    setVideoError(false);
    setIsVideoLoaded(false);
  }, [selectedVideoIndex]);

  // High-Tech LoRaWAN & Microchip HTML5 Canvas Engine
  useEffect(() => {
    if (!isVideoEnabled) return;
    if (currentSource.type !== 'canvas' && isVideoLoaded && !videoError) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // LoRa Nodes Network Simulation
    const nodeCount = 35;
    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulse: number;
      pulseSpeed: number;
      id: string;
      signalRange: number;
    }> = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        id: `LORA-GW-${100 + i}`,
        signalRange: 160 + Math.random() * 80
      });
    }

    // Microchip Grid Traces
    const gridCols = Math.ceil(width / 120);
    const gridRows = Math.ceil(height / 120);

    const draw = () => {
      if (!isPlaying) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Deep Tech Canvas Background Gradient with Brightened High-Contrast Tones
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#0b1329');   // Richer Navy Slate
      bgGrad.addColorStop(0.4, '#0f172a'); // Slate 900
      bgGrad.addColorStop(0.8, '#1e293b'); // Lighter Slate 800
      bgGrad.addColorStop(1, '#0284c7');   // Vivid Sky Blue Tint
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Radial Tech Center Glow for enhanced depth & contrast
      const glowGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height) * 0.7);
      glowGrad.addColorStop(0, 'rgba(14, 165, 233, 0.15)'); // Cyan Glow
      glowGrad.addColorStop(0.6, 'rgba(16, 185, 129, 0.08)'); // Emerald Accent
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw Microchip Grid Traces with clearer, brighter contrast
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)'; // Brighter Cyan trace
      ctx.lineWidth = 1;
      for (let c = 0; c < gridCols; c++) {
        for (let r = 0; r < gridRows; r++) {
          const x = c * 120;
          const y = r * 120;
          ctx.strokeRect(x, y, 120, 120);

          // Microchip IC Pads at intersections with vibrant emerald glow
          if ((c + r) % 3 === 0) {
            ctx.fillStyle = 'rgba(52, 211, 153, 0.4)';
            ctx.fillRect(x - 3, y - 3, 6, 6);
          }
        }
      }

      // Draw Connections (LoRa Mesh Links)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.5;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();

            // Wireless Data Packet Traveling along connection
            const packetPos = (Date.now() / 20 + i * 10) % dist;
            const ratio = packetPos / dist;
            const px = nodes[i].x + (nodes[j].x - nodes[i].x) * ratio;
            const py = nodes[i].y + (nodes[j].y - nodes[i].y) * ratio;

            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Update & Draw LoRa Nodes with high-contrast glowing cores
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.pulse += node.pulseSpeed;
        const pulseRadius = node.radius + Math.sin(node.pulse) * 12;
        const pulseAlpha = (Math.sin(node.pulse) + 1) / 2 * 0.45;

        // Signal Wave Ring
        ctx.strokeStyle = `rgba(52, 211, 153, ${pulseAlpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(0, pulseRadius), 0, Math.PI * 2);
        ctx.stroke();

        // Node Center Core
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + 1, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVideoEnabled, isPlaying, currentSource, isVideoLoaded, videoError]);

  if (!isVideoEnabled) {
    return (
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000')`
        }}
      >
        <div className="absolute inset-0 bg-slate-950/60"></div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-950">
      {/* HTML5 Video Tag for External Video Sources */}
      {currentSource.type === 'video' && !videoError && (
        <video
          key={currentSource.url}
          autoPlay={isPlaying}
          loop
          muted
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          onError={() => {
            console.warn('Video CDN load error, falling back to 60FPS LoRa & Microchip canvas rendering.');
            setVideoError(true);
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoLoaded ? 'opacity-90' : 'opacity-0'
          }`}
        >
          <source src={currentSource.url} type="video/mp4" />
        </video>
      )}

      {/* HTML5 Canvas Rendering for LoRaWAN / Microchips or when Video CDN is loading/fails */}
      {(currentSource.type === 'canvas' || videoError || !isVideoLoaded) && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Subtle aero glass ambient tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/50 pointer-events-none"></div>
    </div>
  );
};
