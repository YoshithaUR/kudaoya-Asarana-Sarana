import { useState, useEffect } from 'react';
import { logoImg } from '../assets/image';
import '../styles/Loader.css';

const RING_SIZE = 340;
const STROKE_WIDTH = 5;
const RADIUS = (RING_SIZE - STROKE_WIDTH * 2) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const sparks = [
    { left: '12%', delay: '0s', duration: '7s', size: '4px' },
    { left: '24%', delay: '1.4s', duration: '8.5s', size: '3px' },
    { left: '38%', delay: '0.6s', duration: '6.5s', size: '5px' },
    { left: '52%', delay: '2.1s', duration: '9s', size: '3px' },
    { left: '66%', delay: '0.9s', duration: '7.5s', size: '4px' },
    { left: '78%', delay: '1.8s', duration: '8s', size: '3px' },
    { left: '89%', delay: '0.3s', duration: '6.8s', size: '5px' },
];

const getStatusLabel = (progress) => {
    if (progress >= 100) return 'සාදරයෙන් පිළිගනිමු!';
    if (progress >= 70) return 'පූරණය වෙමින් පවතී...';
    if (progress >= 35) return 'සහයෝගය • සේවාව • විශ්වාසය';
    return 'ප්‍රජා සත්කාරක උරුමය • 1991 සිට';
};

const Loader = () => {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let fadeTimer;
        let hideTimer;

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    fadeTimer = setTimeout(() => {
                        setFadeOut(true);
                        hideTimer = setTimeout(() => setHidden(true), 800);
                    }, 420);
                    return 100;
                }
                return Math.min(100, prev + 2);
            });
        }, 28);

        return () => {
            clearInterval(interval);
            clearTimeout(fadeTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    if (hidden) return null;

    const dashOffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

    return (
        <div
            className={`loader-wrapper ${fadeOut ? 'fade-out' : ''}`}
            role="status"
            aria-live="polite"
            aria-label="Loading Kudaoya Asarana Sarana Samithiya"
        >
            {/* Atmospheric Background Layers */}
            <div className="loader-rays" aria-hidden="true" />
            <div className="loader-ambient-bg" aria-hidden="true" />
            <div className="loader-frame-border" aria-hidden="true">
                <span className="loader-corner loader-corner--tl" />
                <span className="loader-corner loader-corner--tr" />
                <span className="loader-corner loader-corner--bl" />
                <span className="loader-corner loader-corner--br" />
            </div>

            {/* Floating Golden Sparks */}
            <div className="loader-sparks" aria-hidden="true">
                {sparks.map((spark, idx) => (
                    <span
                        key={idx}
                        className="loader-spark"
                        style={{
                            left: spark.left,
                            width: spark.size,
                            height: spark.size,
                            animationDelay: spark.delay,
                            animationDuration: spark.duration,
                        }}
                    />
                ))}
            </div>

            <div className="loader-content">
                {/* Creative Heroic Logo Stage with SVG Progress Ring */}
                <div className="loader-logo-stage">
                    <div className="loader-aura" aria-hidden="true" />
                    <div className="loader-ring-dashed" aria-hidden="true" />

                    {/* Orbiting Jewel Dot */}
                    <div className="loader-orbit" aria-hidden="true">
                        <span className="loader-orbit-dot" />
                    </div>

                    {/* Real Circular SVG Progress Ring */}
                    <svg
                        className="loader-progress-svg"
                        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                        aria-hidden="true"
                    >
                        <defs>
                            <linearGradient id="loaderRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#FFD600" />
                                <stop offset="55%" stopColor="#BE123C" />
                                <stop offset="100%" stopColor="#FFD600" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx={RING_SIZE / 2}
                            cy={RING_SIZE / 2}
                            r={RADIUS}
                            className="loader-ring-track"
                            strokeWidth={STROKE_WIDTH}
                        />
                        <circle
                            cx={RING_SIZE / 2}
                            cy={RING_SIZE / 2}
                            r={RADIUS}
                            className="loader-ring-value"
                            strokeWidth={STROKE_WIDTH}
                            stroke="url(#loaderRingGrad)"
                            strokeDasharray={CIRCUMFERENCE}
                            strokeDashoffset={dashOffset}
                        />
                    </svg>

                    {/* Massive Crisp Logo Badge */}
                    <div className="loader-logo-badge">
                        <img
                            src={logoImg}
                            alt="කුඩාඔය අසරණ සරණ සමිතිය"
                            className="loader-logo-img"
                        />
                    </div>
                </div>

                {/* Branding Text */}
                <div className="loader-branding">
                    <div className="loader-eyebrow-row">
                        <span className="loader-line" aria-hidden="true" />
                        <span className="loader-eyebrow">EST. 1991 • සත හට සෙත</span>
                        <span className="loader-line loader-line--right" aria-hidden="true" />
                    </div>

                    <h2 className="loader-title">
                        කුඩාඔය අසරණ සරණ සමිතිය
                    </h2>

                    <p className="loader-subtitle">
                        පිළිමතලාව • ශ්‍රී ලංකාව
                    </p>
                </div>

                {/* Sleek Live Progress Bar */}
                <div className="loader-progress-wrap">
                    <div className="loader-progress-track">
                        <div
                            className="loader-progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="loader-progress-meta">
                        <span className="loader-status-text">
                            {getStatusLabel(progress)}
                        </span>
                        <span className="loader-progress-percent">{progress}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loader;
