'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function MusicNav() {
  const pathname = usePathname();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ 
    source: AudioBufferSourceNode; 
    lfo: OscillatorNode; 
    masterGain: GainNode; 
  } | null>(null);
  const intervalsRef = useRef<NodeJS.Timeout[]>([]);

  const navLinks = [
    { label: 'The Life', path: '/' },
    { label: 'The Work', path: '/work-summary' },
    { label: 'The Notes', path: '/notes' },
    { label: 'The Info', path: '/contact' },
  ];

  // ── Pink noise wind layer (modulated by LFO for gusts) ──────────
  const createWindLayer = (audioCtx: AudioContext, masterGain: GainNode) => {
    const sampleRate = audioCtx.sampleRate;
    const bufferSize = sampleRate * 4; // 4-second looping buffer
    const buffer = audioCtx.createBuffer(2, bufferSize, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
      for (let i = 0; i < bufferSize; i++) {
        const w = Math.random() * 2 - 1;
        // Pink noise filtering
        b0 = 0.99886*b0 + w*0.0555179;
        b1 = 0.99332*b1 + w*0.0750759;
        b2 = 0.96900*b2 + w*0.1538520;
        b3 = 0.86650*b3 + w*0.3104856;
        b4 = 0.55000*b4 + w*0.5329522;
        b5 = -0.7616*b5 - w*0.0168980;
        data[i] = (b0+b1+b2+b3+b4+b5+b6 + w*0.5362) * 0.11;
        b6 = w * 0.115926;
      }
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Filter to shape noise into wind
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 350; // Center frequency for wind hum
    lp.Q.value = 1.2;

    const windGain = audioCtx.createGain();
    windGain.gain.value = 0.08; // Soft ambient volume

    // Low Frequency Oscillator (LFO) to simulate gusts
    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.06; // Slow cycle (approx 16 seconds)

    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 150; // Modulate frequency by +/- 150Hz

    // Connect LFO modulation to filter frequency
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);

    source.connect(lp);
    lp.connect(windGain);
    windGain.connect(masterGain);

    lfo.start();
    source.start();

    return { source, lfo };
  };

  // ── Bubbling stream / water flow trickle ────────────────────────
  const playWaterTrickle = (audioCtx: AudioContext, masterGain: GainNode) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(masterGain);

    // Random water bubble frequencies
    const freq = 550 + Math.random() * 950;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.35, audioCtx.currentTime + 0.12);
    osc.type = 'sine';

    // Fast, organic bubble decay envelope
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.005 + Math.random() * 0.007, audioCtx.currentTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);

    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.15);
  };

  // ── Bird chirp (frequency swept oscillator) ─────────────────────
  const playBirdChirp = (audioCtx: AudioContext, masterGain: GainNode) => {
    const numNotes = 2 + Math.floor(Math.random() * 3); // 2-4 chirps in a burst
    const baseFreq = 1900 + Math.random() * 1200;
    const direction = Math.random() > 0.5 ? 1 : -1;

    for (let i = 0; i < numNotes; i++) {
      const t = audioCtx.currentTime + i * 0.12;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(masterGain);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq + direction * i * 150, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq + direction * i * 150 * 1.15, t + 0.08);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.012, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

      osc.start(t);
      osc.stop(t + 0.12);
    }
  };

  const startForestAmbience = (audioCtx: AudioContext) => {
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 2.0); // Smooth fade-in
    masterGain.connect(audioCtx.destination);

    const { source, lfo } = createWindLayer(audioCtx, masterGain);
    nodesRef.current = { source, lfo, masterGain };

    // Water stream: bubble trickles play rapidly (every 150ms-400ms)
    const waterInterval = setInterval(() => {
      if (audioCtx.state !== 'suspended') {
        playWaterTrickle(audioCtx, masterGain);
      }
    }, 150 + Math.random() * 250);

    // Bird chirping: occurs every 5s-10s
    const birdInterval = setInterval(() => {
      if (audioCtx.state !== 'suspended' && Math.random() > 0.25) {
        playBirdChirp(audioCtx, masterGain);
      }
    }, 5000 + Math.random() * 5000);

    intervalsRef.current = [waterInterval, birdInterval];
  };

  const stopForestAmbience = () => {
    intervalsRef.current.forEach(clearInterval);
    intervalsRef.current = [];

    if (nodesRef.current && audioCtxRef.current) {
      const { masterGain, source, lfo } = nodesRef.current;
      const ctx = audioCtxRef.current;
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2); // Smooth fade-out
      setTimeout(() => {
        try { source.stop(); } catch {}
        try { lfo.stop(); } catch {}
        nodesRef.current = null;
      }, 1300);
    }
  };

  const toggleMusic = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    if (isPlaying) {
      setIsPlaying(false);
      stopForestAmbience();
    } else {
      setIsPlaying(true);
      startForestAmbience(ctx);
    }
  };

  useEffect(() => {
    return () => {
      intervalsRef.current.forEach(clearInterval);
      try { nodesRef.current?.source.stop(); } catch {}
    };
  }, []);

  return (
    <div className="fixed font-serif tracking-[0.02em] bottom-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center bg-theme-bg/90 backdrop-blur-lg border border-theme-brand/20 px-1 py-1 rounded-xl shadow-[0_4px_32px_0px_rgba(74,93,35,0.25),0_1px_4px_-1px_rgba(0,0,0,0.1)]">
        <div className="relative flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.path === '/'
              ? pathname === '/'
              : pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                className="relative z-10 px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap text-theme-brand"
                href={link.path}
              >
                {isActive ? (
                  <span className="text-theme-bg bg-theme-brand px-2 py-0.5 rounded block">
                    {link.label}
                  </span>
                ) : (
                  <span className="relative hover:opacity-80 transition-opacity block px-2 py-0.5">
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="w-px h-5 bg-theme-brand/20 mx-1.5"></div>

        <button
          onClick={toggleMusic}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-theme-brand hover:bg-theme-brand hover:text-theme-bg transition-all hover:scale-90 active:scale-75 cursor-pointer"
          aria-label={isPlaying ? 'Stop ambient sounds' : 'Play forest breeze & water stream'}
          title={isPlaying ? 'Stop sounds' : '🍃 Forest breeze & stream water'}
        >
          {isPlaying ? (
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
            </svg>
          ) : (
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          )}
        </button>
      </nav>
    </div>
  );
}
