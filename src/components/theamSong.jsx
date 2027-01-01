import { useState, useRef, useEffect, useCallback } from 'react';
import {
    Pause, Play, PlayCircle, Square, Volume2, VolumeX
} from 'lucide-react';
import { contactbg } from '../assets/image';
import samithiSongWav from '../assets/theamSong/SamithiSong.wav';
import '../styles/theamSong.css';

const FADE_IN_MS = 800;
const FADE_OUT_MS = 600;
const FADE_STEP_MS = 40;

const ThemeSong = ({ videoUrl = '#', audioUrl = samithiSongWav, bgImage = contactbg }) => {
    const sectionRef = useRef(null);
    const audioRef = useRef(null);
    const controlRef = useRef(null);
    const fadeTimerRef = useRef(null);
    const userPausedRef = useRef(false);
    const targetVolumeRef = useRef(0.8);

    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const [isMuted, setIsMuted] = useState(false);

    const clearFade = useCallback(() => {
        if (fadeTimerRef.current) {
            clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
        }
    }, []);

    const fadeVolumeTo = useCallback(
        (target, duration, onComplete) => {
            const audio = audioRef.current;
            if (!audio) return;

            clearFade();

            const startVolume = audio.volume;
            const steps = Math.max(1, Math.round(duration / FADE_STEP_MS));
            const delta = (target - startVolume) / steps;
            let currentStep = 0;

            fadeTimerRef.current = setInterval(() => {
                currentStep += 1;
                if (currentStep >= steps) {
                    audio.volume = Math.min(1, Math.max(0, target));
                    clearFade();
                    if (onComplete) onComplete();
                    return;
                }
                const next = startVolume + delta * currentStep;
                audio.volume = Math.min(1, Math.max(0, next));
            }, FADE_STEP_MS);
        },
        [clearFade],
    );

    /* Sync user volume / mute changes into ref and live audio element */
    useEffect(() => {
        const nextTarget = isMuted ? 0 : volume;
        targetVolumeRef.current = nextTarget;

        if (audioRef.current && !fadeTimerRef.current) {
            audioRef.current.volume = nextTarget;
        }
    }, [volume, isMuted]);

    /* Play only while at least 50% of the THEME SONG section is in view */
    useEffect(() => {
        const sectionEl = sectionRef.current;
        const audio = audioRef.current;
        if (!sectionEl || !audio || !audioUrl) return undefined;

        let isCancelled = false;

        const playWithFadeIn = async () => {
            if (userPausedRef.current || isCancelled) return;
            clearFade();

            try {
                if (audio.paused) {
                    audio.volume = 0;
                    await audio.play();
                }
                if (isCancelled) {
                    audio.pause();
                    return;
                }
                setIsPlaying(true);
                fadeVolumeTo(targetVolumeRef.current, FADE_IN_MS);
            } catch {
                // Gracefully handle browser autoplay restrictions
                if (!isCancelled) {
                    setIsPlaying(false);
                }
            }
        };

        const pauseWithFadeOut = () => {
            if (audio.paused) {
                clearFade();
                setIsPlaying(false);
                return;
            }
            fadeVolumeTo(0, FADE_OUT_MS, () => {
                audio.pause();
                if (!isCancelled) {
                    setIsPlaying(false);
                }
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                        playWithFadeIn();
                    } else {
                        pauseWithFadeOut();
                    }
                });
            },
            { threshold: [0, 0.5, 1] },
        );

        observer.observe(sectionEl);

        return () => {
            isCancelled = true;
            observer.disconnect();
            clearFade();
            audio.pause();
        };
    }, [audioUrl, clearFade, fadeVolumeTo]);

    /* Close audio popover on outside click / Escape */
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (controlRef.current && !controlRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const handleTogglePlay = async () => {
        const audio = audioRef.current;
        if (!audio || !audioUrl) return;

        if (isPlaying) {
            userPausedRef.current = true;
            fadeVolumeTo(0, FADE_OUT_MS, () => {
                audio.pause();
                setIsPlaying(false);
            });
        } else {
            userPausedRef.current = false;
            clearFade();
            try {
                audio.volume = 0;
                await audio.play();
                setIsPlaying(true);
                fadeVolumeTo(targetVolumeRef.current, FADE_IN_MS);
            } catch {
                setIsPlaying(false);
            }
        }
    };

    const handleStop = () => {
        const audio = audioRef.current;
        userPausedRef.current = true;
        clearFade();
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = targetVolumeRef.current;
        }
        setIsPlaying(false);
    };

    const handleVolumeChange = (event) => {
        const nextVolume = parseFloat(event.target.value);
        setVolume(nextVolume);
        targetVolumeRef.current = nextVolume;
        if (nextVolume > 0 && isMuted) {
            setIsMuted(false);
        }
        if (audioRef.current) {
            clearFade();
            audioRef.current.volume = nextVolume;
        }
    };

    const handleToggleMute = () => {
        setIsMuted((prev) => {
            const nextMuted = !prev;
            const nextTarget = nextMuted ? 0 : volume;
            targetVolumeRef.current = nextTarget;
            if (audioRef.current) {
                clearFade();
                audioRef.current.volume = nextTarget;
            }
            return nextMuted;
        });
    };

    const displayVolume = isMuted ? 0 : Math.round(volume * 100);

    return (
        <section id="theme-song" ref={sectionRef} className="theme-song-section">
            <img
                src={bgImage}
                alt="Kudaoya Theme Song Background"
                className="theme-song-bg"
            />
            <div className="theme-song-overlay" aria-hidden="true" />

            <audio
                ref={audioRef}
                src={audioUrl}
                preload="metadata"
                loop
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
            />

            <div className="theme-song-content">
                <header>
                    <span className="theme-song-eyebrow">
                        ♪ THEME SONG • සමිති ගීතය
                    </span>

                    <h2 className="theme-song-heading">
                        තේමා ගීතය
                    </h2>

                    <div className="theme-song-dashes" aria-hidden="true">
                        <span className="theme-song-dash theme-song-dash--yellow" />
                        <span className="theme-song-dash theme-song-dash--rose" />
                        <span className="theme-song-dash theme-song-dash--white" />
                    </div>
                </header>

                <div className="theme-song-lyrics">
                    <p className="theme-song-verse theme-song-verse--yellow">
                        මතලාවේ කුඩාඔයේ........
                        <br />
                        සතහට සෙත සදනා
                        <br />
                        අසරණ සරණ සමිතියේ
                        <br />
                        සාමාජිකයින් අපි සැවොමා........||
                    </p>

                    <p className="theme-song-verse theme-song-verse--white">
                        ගමේ පවුල් වෙත පිහිට වෙමින්
                        <br />
                        සැප දුක සමසේ බෙදා ගමින්........//
                        <br />
                        එක පවුලක් සේ දිවි ගෙවමින්
                        <br />
                        දියුණුව පෙන්වන සමිතියක්
                        <br />
                        පිහිටට එන අපි සමිතියක්
                        <br />
                        පිළිමතලාවේ.........
                    </p>

                    <p className="theme-song-verse theme-song-verse--white">
                        පොදු වැඩකදී අපි උදව් වෙමින්
                        <br />
                        යහපත වෙනුවෙන් වැඩ කරමින්..........//
                        <br />
                        සහන මුදල් දී සහය හිමින්
                        <br />
                        සෙත සලසවන සමිතියක්
                        <br />
                        යහමග පෙන්වන සමිතියක් පිළිමතලාවේ..........
                    </p>

                    <p className="theme-song-verse theme-song-verse--yellow">
                        සිසු කැල කැල වෙත අපි උදව් කරමින්
                        <br />
                        ගිලනුන්ට සුව සෙත සදමින්........
                        <br />
                        දැනුවත් කර සැම බුදු දහමින්
                        <br />
                        සිත සනසවන සමිතියක්
                        <br />
                        යහපත පෙන්වන සමිතියක් පිළිමතලාවේ...........
                    </p>
                </div>
            </div>

            <div className="theme-song-actions">
                <a
                    href={videoUrl}
                    target={videoUrl !== '#' ? '_blank' : undefined}
                    rel={videoUrl !== '#' ? 'noopener noreferrer' : undefined}
                    className="theme-song-btn-video"
                >
                    <PlayCircle size={18} strokeWidth={2} aria-hidden="true" />
                    Watch Full Video
                </a>

                <div className="theme-song-audio-wrap" ref={controlRef}>
                    {isOpen && (
                        <div className="theme-song-audio-panel" role="group" aria-label="Audio controls">
                            <div className="theme-song-audio-buttons">
                                <button
                                    type="button"
                                    onClick={handleTogglePlay}
                                    disabled={!audioUrl}
                                    className="theme-song-ctrl-btn theme-song-ctrl-btn--primary"
                                    aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                                    title={isPlaying ? 'Pause' : 'Play'}
                                >
                                    {isPlaying ? (
                                        <Pause size={15} strokeWidth={2.5} aria-hidden="true" />
                                    ) : (
                                        <Play size={15} strokeWidth={2.5} aria-hidden="true" />
                                    )}
                                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={handleStop}
                                    disabled={!audioUrl}
                                    className="theme-song-ctrl-btn"
                                    aria-label="Stop audio"
                                    title="Stop"
                                >
                                    <Square size={14} strokeWidth={2.5} aria-hidden="true" />
                                    <span>Stop</span>
                                </button>
                            </div>

                            <div className="theme-song-volume-row">
                                <button
                                    type="button"
                                    onClick={handleToggleMute}
                                    className="theme-song-mute-btn"
                                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                                    title={isMuted ? 'Unmute' : 'Mute'}
                                >
                                    {isMuted || volume === 0 ? (
                                        <VolumeX size={16} strokeWidth={2} aria-hidden="true" />
                                    ) : (
                                        <Volume2 size={16} strokeWidth={2} aria-hidden="true" />
                                    )}
                                </button>

                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.05"
                                    value={isMuted ? 0 : volume}
                                    onChange={handleVolumeChange}
                                    className="theme-song-volume-slider"
                                    aria-label="Volume"
                                />

                                <span className="theme-song-volume-label">{displayVolume}%</span>
                            </div>

                            {!audioUrl && (
                                <p className="theme-song-audio-note">
                                    Audio file not linked yet
                                </p>
                            )}
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="theme-song-btn-audio"
                        aria-expanded={isOpen}
                        aria-label="Toggle audio controls"
                    >
                        {isMuted || displayVolume === 0 ? (
                            <VolumeX size={18} strokeWidth={2} aria-hidden="true" />
                        ) : (
                            <Volume2 size={18} strokeWidth={2} aria-hidden="true" />
                        )}
                        Audio
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ThemeSong;
