"use client";

import { useState, useEffect } from "react";
import FloatingHearts from "../components/FloatingHearts";
import LyricsPortrait from "../components/LyricsPortrait";
import MusicPlayer from "../components/MusicPlayer";
import LyricsDisplay from "../components/LyricsDisplay";

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 300);
    const t2 = setTimeout(() => setShowSubtitle(true), 1200);
    const t3 = setTimeout(() => setShowScroll(true), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <FloatingHearts />

      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="hero-gradient relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Decorative orbs */}
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(168, 130, 200, 0.06), transparent)",
            top: "5%",
            left: "-10%",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(200, 150, 170, 0.05), transparent)",
            bottom: "15%",
            right: "-8%",
          }}
        />

        {/* Main content */}
        <div className="relative z-10 text-center max-w-3xl">
          {/* Date tag */}
          <div
            className="mb-10"
            style={{
              opacity: showContent ? 1 : 0,
              transform: showContent ? "translateY(0)" : "translateY(20px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <span
              className="inline-block text-xs tracking-[0.35em] uppercase"
              style={{ color: "rgba(200, 170, 190, 0.5)" }}
            >
            </span>
          </div>

          {/* Title */}
          <h1
            className="title-shimmer text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
            style={{
              fontFamily: "var(--font-display)",
              opacity: showContent ? 1 : 0,
              transform: showContent ? "translateY(0)" : "translateY(30px)",
              transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
            }}
          >
            Happy w u
          </h1>

          {/* Name */}
          <div
            style={{
              opacity: showSubtitle ? 1 : 0,
              transform: showSubtitle ? "translateY(0)" : "translateY(20px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <p
              className="text-4xl sm:text-5xl md:text-6xl mb-6"
              style={{
                fontFamily: "var(--font-script)",
                color: "var(--rose-light)",
              }}
            >
            </p>
            <div
              className="mx-auto h-px w-16 mb-6"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(200, 170, 190, 0.3), transparent)",
              }}
            />
            <p
              className="text-sm md:text-base mt-4 max-w-sm mx-auto leading-relaxed"
              style={{
                color: "rgba(200, 180, 195, 0.45)",
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                letterSpacing: "0.02em",
              }}
            >
            </p>
          </div>

          {/* Scroll indicator */}
          <div
            className="mt-12"
            style={{
              opacity: showScroll ? 1 : 0,
              transition: "opacity 1s ease-out",
              animation: showScroll ? "subtleFloat 3s ease-in-out infinite" : "none",
            }}
          >
            <a
              href="#portrait"
              className="inline-flex flex-col items-center gap-2 no-underline"
              style={{ color: "rgba(200, 170, 190, 0.25)" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ DIVIDER ═══════════ */}
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(200, 170, 190, 0.1), transparent)",
        }}
      />

      {/* ═══════════ LYRICS PORTRAIT ═══════════ */}
      <div id="portrait">
        <LyricsPortrait />
      </div>

      {/* ═══════════ FOOTER ═══════════ */}
      <section className="relative py-20 md:py-28 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <div
            className="mx-auto mb-6 h-px w-16"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(200, 170, 190, 0.2), transparent)",
            }}
          />
          <p
            className="text-lg md:text-xl"
            style={{
              fontFamily: "var(--font-script)",
              color: "rgba(253, 121, 168, 0.5)",
            }}
          >
            happy with you
          </p>
          <p
            className="text-xs mt-4"
            style={{ color: "rgba(200, 180, 195, 0.2)" }}
          >
            ✦
          </p>
        </div>
        {/* Bottom spacer for music player */}
        <div className="h-24" />
      </section>

      {/* ═══════════ MUSIC PLAYER ═══════════ */}
      <MusicPlayer />
    </div>
  );
}
