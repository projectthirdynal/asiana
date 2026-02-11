"use client";

import { useRef, useEffect, useState, useCallback } from "react";

const LYRICS_TEXT = `Love I've been on the road for hours all alone Just to get to you Love Oh I could do this every day So come my way yeah Say a prayer Say a prayer before I turn off the lights Get undressed Get undressed there ain't no reason to hide 'cause not everybody's obsessed with a body I'm up for the beauty and light from within You have me already this ain't ordinary My hands get unsteady every time you let me in I've been attached with the feeling Of love reciprocating and waking up with you by my side Stuck in the same page for ages But baby you're ageless And fate is in our hands somehow I'm happy with you I'm happy with you I'm happy with you I'm happy with you I'm happy with you babe What I'd do to have you under my sheets What I would do to feel your heat You turn a glow into a fire My love don't expire you're my lifeline lifeline You are all I crave and all I seek Yet I'll take it day by day don't give a fuck 'bout the wait Man that's a promise I'm bein' honest You nothing compares to me and you You you are the one I belong to Oh I've been attached with the feeling Of love reciprocating and waking up with you by my side Stuck in the same page for ages But baby you're ageless And fate is in our hands somehow I'm happy with you I'm happy with you I'm happy with you I'm happy with you I'm happy with you babe `;

export default function LyricsPortrait() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [canvasDimensions, setCanvasDimensions] = useState({ width: 500, height: 700 });
    const animFrameRef = useRef<number | null>(null);

    const drawPortrait = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = "/new_portrait.jpeg";

        img.onload = () => {
            // Determine canvas size based on viewport
            const maxWidth = Math.min(window.innerWidth - 48, 550);
            const aspectRatio = img.height / img.width;
            const width = maxWidth;
            const height = Math.round(width * aspectRatio);

            setCanvasDimensions({ width, height });
            canvas.width = width;
            canvas.height = height;

            // Draw image to offscreen canvas to sample pixels
            const offscreen = document.createElement("canvas");
            offscreen.width = width;
            offscreen.height = height;
            const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
            if (!offCtx) return;

            offCtx.drawImage(img, 0, 0, width, height);
            const imageData = offCtx.getImageData(0, 0, width, height);
            const pixels = imageData.data;

            // Clear main canvas with dark background
            ctx.fillStyle = "#0a0008";
            ctx.fillRect(0, 0, width, height);

            // Layer 1: Draw the actual image at low opacity as a recognizable base
            ctx.globalAlpha = 0.3;
            ctx.drawImage(img, 0, 0, width, height);
            ctx.globalAlpha = 1.0;

            // Text rendering settings — smaller/denser text = more detail
            const fontSize = Math.max(6, Math.round(width / 85));
            const lineHeight = fontSize + 1;
            ctx.font = `${fontSize}px 'Inter', 'Arial', sans-serif`;
            ctx.textBaseline = "top";

            let charIndex = 0;
            const text = LYRICS_TEXT;

            // Animate drawing row by row
            let y = 0;
            const rowsPerFrame = 5;

            const drawFrame = () => {
                const rowsToDraw = Math.min(rowsPerFrame, Math.ceil((height - y) / lineHeight));

                for (let r = 0; r < rowsToDraw && y < height; r++) {
                    let x = 1;
                    while (x < width - fontSize) {
                        const char = text[charIndex % text.length];
                        charIndex++;

                        // Sample pixel at this position
                        const px = Math.min(Math.floor(x), width - 1);
                        const py = Math.min(Math.floor(y + lineHeight / 2), height - 1);
                        const idx = (py * width + px) * 4;
                        const r_val = pixels[idx];
                        const g_val = pixels[idx + 1];
                        const b_val = pixels[idx + 2];

                        // Calculate brightness
                        const brightness = (r_val * 0.299 + g_val * 0.587 + b_val * 0.114) / 255;

                        // Use mostly original colors with a very subtle warm tint
                        const tintR = Math.round(r_val * 0.85 + 240 * 0.15);
                        const tintG = Math.round(g_val * 0.85 + 80 * 0.15);
                        const tintB = Math.round(b_val * 0.85 + 140 * 0.15);

                        // High opacity for all areas — the text IS the image
                        const alpha = 0.5 + brightness * 0.5;

                        ctx.fillStyle = `rgba(${tintR}, ${tintG}, ${tintB}, ${alpha})`;

                        // Bold text in darker (subject) areas for emphasis
                        if (brightness < 0.35) {
                            ctx.font = `bold ${fontSize + 1}px 'Inter', 'Arial', sans-serif`;
                        } else if (brightness > 0.65) {
                            ctx.font = `${fontSize}px 'Inter', 'Arial', sans-serif`;
                        } else {
                            ctx.font = `500 ${fontSize}px 'Inter', 'Arial', sans-serif`;
                        }

                        ctx.fillText(char, x, y);
                        x += ctx.measureText(char).width + 0.3;
                    }
                    y += lineHeight;
                }

                if (y < height) {
                    animFrameRef.current = requestAnimationFrame(drawFrame);
                } else {
                    setIsLoaded(true);
                }
            };

            animFrameRef.current = requestAnimationFrame(drawFrame);
        };
    }, []);

    useEffect(() => {
        drawPortrait();

        return () => {
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current);
            }
        };
    }, [drawPortrait]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current);
            }
            setIsLoaded(false);
            drawPortrait();
        };

        let resizeTimeout: NodeJS.Timeout;
        const debouncedResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(handleResize, 500);
        };

        window.addEventListener("resize", debouncedResize);
        return () => {
            window.removeEventListener("resize", debouncedResize);
            clearTimeout(resizeTimeout);
        };
    }, [drawPortrait]);

    return (
        <section className="portrait-section relative py-20 md:py-32 flex flex-col items-center justify-center px-6">
            {/* Section title */}
            <div
                className="text-center mb-12 md:mb-16"
                style={{ animation: "fadeInUp 1s ease-out forwards" }}
            >
                <p
                    className="text-lg md:text-xl mb-3"
                    style={{
                        fontFamily: "var(--font-script)",
                        color: "var(--rose-light)",
                        fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                    }}
                >
                    A portrait made from our song
                </p>
                <h2
                    className="text-2xl md:text-4xl font-bold"
                    style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--warm-white)",
                    }}
                >
                    Lyrics Portrait
                </h2>
                <div
                    className="mx-auto mt-4 h-px w-24"
                    style={{
                        background: "linear-gradient(90deg, transparent, var(--rose), transparent)",
                    }}
                />
            </div>

            {/* Canvas container */}
            <div className="portrait-canvas-container" style={{ animation: "fadeIn 2s ease-out forwards" }}>
                <canvas
                    ref={canvasRef}
                    width={canvasDimensions.width}
                    height={canvasDimensions.height}
                    style={{
                        display: "block",
                        width: "100%",
                        maxWidth: `${canvasDimensions.width}px`,
                        height: "auto",
                    }}
                />

                {/* Subtle overlay gradient for polish */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to bottom, transparent 80%, rgba(10, 0, 8, 0.6) 100%)",
                        borderRadius: "16px",
                    }}
                />
            </div>

            {/* Caption */}
            <p
                className="mt-8 text-sm text-center max-w-md"
                style={{
                    color: "rgba(253, 121, 168, 0.6)",
                    fontFamily: "var(--font-body)",
                    animation: isLoaded ? "fadeIn 1s ease-out forwards" : "none",
                    opacity: isLoaded ? 1 : 0,
                }}
            >
            </p>
        </section>
    );
}
