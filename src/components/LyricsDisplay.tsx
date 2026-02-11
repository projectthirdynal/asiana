"use client";

import { useEffect, useRef } from "react";

interface LyricLine {
    text: string;
    isChorus: boolean;
    isSection: boolean;
}

const LYRICS: LyricLine[] = [
    { text: "Love", isChorus: false, isSection: true },
    { text: "I've been on the road for hours all alone", isChorus: false, isSection: false },
    { text: "Just to get to you", isChorus: false, isSection: false },
    { text: "Love", isChorus: false, isSection: true },
    { text: "Oh, I could do this every day", isChorus: false, isSection: false },
    { text: "So come my way, yeah", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "Say a prayer", isChorus: false, isSection: false },
    { text: "Say a prayer before I turn off the lights, mmh, ohh", isChorus: false, isSection: false },
    { text: "Get undressed", isChorus: false, isSection: false },
    { text: "Get undressed, there ain't no reason to hide", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "'Cause not everybody's obsessed with a body", isChorus: false, isSection: false },
    { text: "I'm up for the beauty and light from within", isChorus: false, isSection: false },
    { text: "You have me already, this ain't ordinary", isChorus: false, isSection: false },
    { text: "My hands get unsteady every time you let me in", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "I've been attached with the feeling", isChorus: false, isSection: false },
    { text: "Of love reciprocating and waking up with you by my side", isChorus: false, isSection: false },
    { text: "Stuck in the same page for ages", isChorus: false, isSection: false },
    { text: "But, baby, you're ageless", isChorus: false, isSection: false },
    { text: "And fate is in our hands somehow", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you, babe", isChorus: true, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "What I'd do to have you under my sheets", isChorus: false, isSection: false },
    { text: "What I would do to feel your heat", isChorus: false, isSection: false },
    { text: "You turn a glow into a fire", isChorus: false, isSection: false },
    { text: "My love don't expire, you're my lifeline, lifeline", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "You are all I crave and all I seek", isChorus: false, isSection: false },
    { text: "Yet I'll take it day by day", isChorus: false, isSection: false },
    { text: "Don't give a fuck 'bout the wait", isChorus: false, isSection: false },
    { text: "Man, that's a promise, I'm bein' honest", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "You, nothing compares to me and you", isChorus: false, isSection: false },
    { text: "You, you are the one I belong to", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "Oh, I've been attached with the feeling", isChorus: false, isSection: false },
    { text: "Of love reciprocating and waking up with you by my side", isChorus: false, isSection: false },
    { text: "Stuck in the same page for ages", isChorus: false, isSection: false },
    { text: "But, baby, you're ageless", isChorus: false, isSection: false },
    { text: "And fate is in our hands somehow", isChorus: false, isSection: false },
    { text: "", isChorus: false, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you", isChorus: true, isSection: false },
    { text: "I'm happy with you, babe", isChorus: true, isSection: false },
];

export default function LyricsDisplay() {
    const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        lineRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="lyrics-section relative py-20 md:py-32 px-6">
            {/* Section header */}
            <div className="text-center mb-16 md:mb-24">
                <p
                    className="text-lg md:text-xl mb-3"
                    style={{
                        fontFamily: "var(--font-script)",
                        color: "var(--rose-light)",
                        fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                    }}
                >
                </p>
                <h2
                    className="text-2xl md:text-4xl font-bold mb-2"
                    style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--warm-white)",
                    }}
                >
                    Happy w u
                </h2>
                <p
                    className="text-sm"
                    style={{ color: "rgba(253, 121, 168, 0.5)" }}
                >
                </p>
                <div
                    className="mx-auto mt-6 h-px w-24"
                    style={{
                        background: "linear-gradient(90deg, transparent, var(--rose), transparent)",
                    }}
                />
            </div>

            {/* Lyrics */}
            <div className="max-w-2xl mx-auto space-y-1">
                {LYRICS.map((line, index) => {
                    if (line.text === "") {
                        return <div key={index} className="h-8" />;
                    }

                    return (
                        <div
                            key={index}
                            ref={(el) => { lineRefs.current[index] = el; }}
                            className={`lyric-line py-2 ${line.isChorus ? "chorus" : ""}`}
                            style={{
                                transitionDelay: `${(index % 8) * 80}ms`,
                            }}
                        >
                            <p
                                className={`text-center leading-relaxed ${line.isSection
                                    ? "text-2xl md:text-3xl font-bold"
                                    : line.isChorus
                                        ? "text-xl md:text-2xl font-semibold"
                                        : "text-base md:text-lg"
                                    }`}
                                style={{
                                    fontFamily: line.isSection
                                        ? "var(--font-display)"
                                        : line.isChorus
                                            ? "var(--font-display)"
                                            : "var(--font-body)",
                                    color: line.isSection
                                        ? "var(--gold)"
                                        : line.isChorus
                                            ? "var(--rose-light)"
                                            : "rgba(245, 230, 240, 0.75)",
                                    fontStyle: line.isSection ? "italic" : "normal",
                                    letterSpacing: line.isChorus ? "0.02em" : "normal",
                                }}
                            >
                                {line.text}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Credits */}
            <div className="text-center mt-16 md:mt-24">
                <div
                    className="mx-auto mb-6 h-px w-24"
                    style={{
                        background: "linear-gradient(90deg, transparent, var(--violet), transparent)",
                    }}
                />
                <p
                    className="text-xs"
                    style={{ color: "rgba(245, 230, 240, 0.3)" }}
                >
                    Songwriters: Arthur Nery / Jason Dhakal
                </p>
                <p
                    className="text-xs mt-1"
                    style={{ color: "rgba(245, 230, 240, 0.2)" }}
                >
                    Happy w u lyrics © Sentric Music
                </p>
            </div>

            {/* Bottom spacer for music player */}
            <div className="h-20" />
        </section>
    );
}
