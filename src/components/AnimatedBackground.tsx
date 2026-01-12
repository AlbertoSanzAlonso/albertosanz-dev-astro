import React, { useEffect, useRef } from 'react';

const AnimatedBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Code snippets to animate
        const codeLines = [
            'const developer = "albertosanzdev";',
            'function solve(problem) {',
            '  return simpleSolution;',
            '}',
            'import { innovation } from "tech";',
            'while (learning) { grow(); }',
        ];

        // Particle class for floating code
        class CodeParticle {
            x: number;
            y: number;
            text: string;
            speed: number;
            opacity: number;

            constructor() {
                this.x = Math.random() * (canvas?.width || 0);
                this.y = Math.random() * (canvas?.height || 0);
                this.text = codeLines[Math.floor(Math.random() * codeLines.length)];
                this.speed = 0.2 + Math.random() * 0.3;
                this.opacity = 0.1 + Math.random() * 0.2;
            }

            update() {
                this.y -= this.speed;
                if (this.y < -20) {
                    this.y = (canvas?.height || 0) + 20;
                    this.x = Math.random() * (canvas?.width || 0);
                }
            }

            draw(context: CanvasRenderingContext2D) {
                context.save();
                context.globalAlpha = this.opacity;
                context.fillStyle = getComputedStyle(document.documentElement)
                    .getPropertyValue('--color-primary') || '#007ACC';
                context.font = '14px "Fira Code", monospace';
                context.fillText(this.text, this.x, this.y);
                context.restore();
            }
        }

        // Create particles
        const particles: CodeParticle[] = [];
        const particleCount = Math.floor((canvas.width * canvas.height) / 50000);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new CodeParticle());
        }

        // Animation loop
        let animationId: number;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                particle.update();
                particle.draw(ctx);
            });

            animationId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
            style={{ opacity: 0.4 }}
        />
    );
};

export default AnimatedBackground;
