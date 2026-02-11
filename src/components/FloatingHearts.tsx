"use client";

import { useEffect, useState } from "react";

interface Heart {
    id: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
}

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<Heart[]>([]);

    useEffect(() => {
        const generated: Heart[] = Array.from({ length: 18 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            size: 10 + Math.random() * 20,
            duration: 10 + Math.random() * 14,
            delay: Math.random() * 18,
            opacity: 0.1 + Math.random() * 0.25,
        }));
        setHearts(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map((heart) => (
                <span
                    key={heart.id}
                    className="heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.duration}s`,
                        animationDelay: `${heart.delay}s`,
                        opacity: heart.opacity,
                    }}
                >
                    ❤
                </span>
            ))}
        </div>
    );
}
