import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface ScrollCanvasProps {
  frames: HTMLImageElement[];
}

export function ScrollCanvas({ frames }: ScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate the corresponding frame index based on scroll progress
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frames.length - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!canvasRef.current || frames.length === 0) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    // Round to get the nearest valid frame
    const index = Math.min(Math.max(Math.round(latest), 0), frames.length - 1);
    const img = frames[index];

    if (img) {
      // Draw image scaled to fill canvas
      const canvas = canvasRef.current;
      const { width, height } = canvas;
      
      // Keep aspect ratio
      const imgRatio = img.width / img.height;
      const canvasRatio = width / height;
      
      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
      } else {
        drawHeight = width / imgRatio;
        offsetY = (height - drawHeight) / 2;
      }
      
      ctx.fillStyle = '#050505'; // matches dark bg
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  });

  // Initial draw and handle resize
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        // High DPI canvas support
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Force a redraw
        const index = Math.min(Math.max(Math.round(frameIndex.get()), 0), frames.length - 1);
        const img = frames[index];
        if (img) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            const canvas = canvasRef.current;
            const { width, height } = canvas;
            const imgRatio = img.width / img.height;
            const canvasRatio = width / height;
            let drawWidth = width;
            let drawHeight = height;
            let offsetX = 0;
            let offsetY = 0;
            if (imgRatio > canvasRatio) {
              drawWidth = height * imgRatio;
              offsetX = (width - drawWidth) / 2;
            } else {
              drawHeight = width / imgRatio;
              offsetY = (height - drawHeight) / 2;
            }
            ctx.fillStyle = '#050505';
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
          }
        }
      }
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [frames, frameIndex]);

  // Parallax Text Animations based on milestone
  // Total frames: 300, so progress works as:
  // "Fresh Ingredients": Frame 60 (progress 60/300 = 0.2)
  // "Crafted With Care": Frame 120 (progress 120/300 = 0.4)
  // "For Every Occasion": Frame 180 (progress 180/300 = 0.6)
  
  const text1Opacity = useTransform(scrollYProgress, [0.15, 0.2, 0.25, 0.3], [0, 1, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0.15, 0.3], [50, -50]);

  const text2Opacity = useTransform(scrollYProgress, [0.35, 0.4, 0.45, 0.5], [0, 1, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.35, 0.5], [50, -50]);

  const text3Opacity = useTransform(scrollYProgress, [0.55, 0.6, 0.65, 0.7], [0, 1, 1, 0]);
  const text3Y = useTransform(scrollYProgress, [0.55, 0.7], [50, -50]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-dark">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        {/* Overlays to transition nicely at edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-transparent opacity-80 h-32" />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-80 h-32" />

        {/* Parallax Txt Overlays */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.h2 
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl text-center px-4"
            style={{ opacity: text1Opacity, y: text1Y }}
          >
            Fresh <span className="text-gold italic">Ingredients</span>
          </motion.h2>

          <motion.h2 
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl text-center px-4"
            style={{ opacity: text2Opacity, y: text2Y }}
          >
            Crafted With <span className="text-gold italic">Care</span>
          </motion.h2>

          <motion.h2 
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl text-center px-4"
            style={{ opacity: text3Opacity, y: text3Y }}
          >
            For Every <span className="text-gold italic">Occasion</span>
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
