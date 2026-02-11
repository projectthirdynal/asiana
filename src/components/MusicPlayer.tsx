"use client";

import { useRef, useState, useEffect, useCallback } from "react";

export default function MusicPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.7);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = volume;

        const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
        const handleLoadedMetadata = () => setDuration(audio.duration);
        const handleEnded = () => setIsPlaying(false);

        audio.addEventListener("timeupdate", handleTimeUpdate);
        audio.addEventListener("loadedmetadata", handleLoadedMetadata);
        audio.addEventListener("ended", handleEnded);

        return () => {
            audio.removeEventListener("timeupdate", handleTimeUpdate);
            audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
            audio.removeEventListener("ended", handleEnded);
        };
    }, [volume]);

    const togglePlay = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
        } else {
            audio.play();
        }
        setIsPlaying(!isPlaying);
    }, [isPlaying]);

    const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const audio = audioRef.current;
        if (!audio) return;
        const time = parseFloat(e.target.value);
        audio.currentTime = time;
        setCurrentTime(time);
    }, []);

    const handleVolume = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        if (audioRef.current) {
            audioRef.current.volume = vol;
        }
    }, []);

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <>
            <audio ref={audioRef} src="/happy-w-u.mp3" preload="metadata" />

            {/* Fixed bottom player */}
            <div
                className="fixed bottom-0 left-0 right-0 z-50 player-glass"
                style={{
                    transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                {/* Progress bar track (visual) */}
                <div className="relative w-full h-1 bg-white/5">
                    <div
                        className="absolute top-0 left-0 h-full"
                        style={{
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, var(--violet), var(--rose), var(--rose-light))",
                            transition: "width 0.3s linear",
                            boxShadow: "0 0 10px rgba(232, 67, 147, 0.4)",
                        }}
                    />
                </div>

                <div className="max-w-4xl mx-auto px-4 py-3">
                    <div className="flex items-center gap-4">
                        {/* Vinyl disc / Album art */}
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="relative flex-shrink-0 w-12 h-12 rounded-full overflow-hidden cursor-pointer"
                            style={{
                                background: "linear-gradient(135deg, var(--violet-dark), var(--rose-dark))",
                                border: "2px solid rgba(232, 67, 147, 0.3)",
                            }}
                            aria-label="Toggle player details"
                        >
                            <div
                                className={`vinyl-disc absolute inset-1 rounded-full ${isPlaying ? "spinning" : ""
                                    }`}
                                style={{
                                    background:
                                        "conic-gradient(from 0deg, var(--rose-dark), var(--violet-dark), var(--rose), var(--violet), var(--rose-dark))",
                                }}
                            >
                                <div
                                    className="absolute inset-0 m-auto w-3 h-3 rounded-full"
                                    style={{ background: "var(--background)" }}
                                />
                            </div>
                        </button>

                        {/* Song info */}
                        <div className="flex-1 min-w-0">
                            <p
                                className="text-sm font-medium truncate"
                                style={{ color: "var(--warm-white)" }}
                            >
                                Happy w u
                            </p>

                        </div>

                        {/* Play button */}
                        <button
                            onClick={togglePlay}
                            className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                            style={{
                                background: "linear-gradient(135deg, var(--rose), var(--rose-light))",
                                boxShadow: isPlaying
                                    ? "0 0 20px rgba(232, 67, 147, 0.5)"
                                    : "0 0 10px rgba(232, 67, 147, 0.3)",
                            }}
                            aria-label={isPlaying ? "Pause" : "Play"}
                        >
                            {isPlaying ? (
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                >
                                    <rect x="6" y="4" width="4" height="16" rx="1" />
                                    <rect x="14" y="4" width="4" height="16" rx="1" />
                                </svg>
                            ) : (
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                >
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            )}
                        </button>

                        {/* Time */}
                        <div
                            className="hidden sm:flex items-center gap-2 text-xs flex-shrink-0"
                            style={{ color: "rgba(245, 230, 240, 0.5)" }}
                        >
                            <span className="w-10 text-right">{formatTime(currentTime)}</span>
                            <span>/</span>
                            <span className="w-10">{formatTime(duration)}</span>
                        </div>

                        {/* Volume */}
                        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="rgba(253, 121, 168, 0.5)"
                                strokeWidth="2"
                            >
                                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                                {volume > 0 && (
                                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                )}
                                {volume > 0.5 && (
                                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                                )}
                            </svg>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={handleVolume}
                                className="volume-slider"
                            />
                        </div>
                    </div>

                    {/* Expanded: Seek bar */}
                    {isExpanded && (
                        <div
                            className="mt-3 flex items-center gap-3"
                            style={{ animation: "fadeIn 0.3s ease-out" }}
                        >
                            <span
                                className="text-xs w-10 text-right"
                                style={{ color: "rgba(245, 230, 240, 0.5)" }}
                            >
                                {formatTime(currentTime)}
                            </span>
                            <input
                                type="range"
                                min="0"
                                max={duration || 0}
                                step="0.1"
                                value={currentTime}
                                onChange={handleSeek}
                                className="progress-bar flex-1"
                            />
                            <span
                                className="text-xs w-10"
                                style={{ color: "rgba(245, 230, 240, 0.5)" }}
                            >
                                {formatTime(duration)}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
