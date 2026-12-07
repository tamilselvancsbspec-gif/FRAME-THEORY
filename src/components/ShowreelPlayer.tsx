import { useState, useEffect, useRef, useCallback, ChangeEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Upload,
  ArrowUpRight,
} from 'lucide-react';
import { SHOWREEL_CHAPTERS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_DURATION = 48;

export function ShowreelPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoDuration, setLocalVideoDuration] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageCardRef = useRef<HTMLDivElement>(null);
  const tiltFrameRef = useRef<HTMLDivElement>(null);
  const fullscreenRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const effectiveDuration =
    localVideoUrl && localVideoDuration > 0 ? localVideoDuration : TOTAL_DURATION;

  const activeChapter = SHOWREEL_CHAPTERS[activeIdx] || SHOWREEL_CHAPTERS[0];
  const nextChapter = SHOWREEL_CHAPTERS[(activeIdx + 1) % SHOWREEL_CHAPTERS.length];
  const prevChapter =
    SHOWREEL_CHAPTERS[(activeIdx - 1 + SHOWREEL_CHAPTERS.length) % SHOWREEL_CHAPTERS.length];

  // GSAP entrance rise on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageCardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(stageCardRef.current, {
        y: 42,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stageCardRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Preload chapter images for smooth 60fps canvas rendering
  useEffect(() => {
    SHOWREEL_CHAPTERS.forEach((ch) => {
      if (!imagesRef.current[ch.id]) {
        const img = new Image();
        img.src = ch.image;
        imagesRef.current[ch.id] = img;
      }
    });
  }, []);

  // Cleanup uploaded local video blob
  useEffect(() => {
    return () => {
      if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    };
  }, [localVideoUrl]);

  // Ambient studio synth audio
  const stopAmbientAudio = useCallback(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15);
    }
  }, []);

  const startAmbientAudio = useCallback(() => {
    if (localVideoUrl) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextCtor) return;
        const ctx = new AudioContextCtor();
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const osc3 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.value = 110;
        osc2.type = 'triangle';
        osc2.frequency.value = 164.81;
        osc3.type = 'sine';
        osc3.frequency.value = 246.94;

        filter.type = 'lowpass';
        filter.frequency.value = 420;
        gain.gain.value = 0;

        osc1.connect(filter);
        osc2.connect(filter);
        osc3.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc3.start();

        audioCtxRef.current = ctx;
        gainNodeRef.current = gain;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0.045, audioCtxRef.current.currentTime, 0.3);
      }
    } catch {
      // Ignore browser Web Audio restrictions
    }
  }, [localVideoUrl]);

  useEffect(() => {
    if (isPlaying && !isMuted) {
      startAmbientAudio();
    } else {
      stopAmbientAudio();
    }
  }, [isPlaying, isMuted, startAmbientAudio, stopAmbientAudio]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  // Playback timer synced with active chapter index
  useEffect(() => {
    if (!isPlaying || localVideoUrl) return;
    let lastTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        const wrapped = next >= TOTAL_DURATION ? 0 : next;
        const chIdx = SHOWREEL_CHAPTERS.findIndex(
          (ch) => wrapped >= ch.startTime && wrapped < ch.endTime
        );
        if (chIdx >= 0) {
          setActiveIdx(chIdx);
        }
        return wrapped;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, localVideoUrl]);

  // 60fps Canvas Cinema Engine
  useEffect(() => {
    if (localVideoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 1280;
    const height = 720;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    const ch = SHOWREEL_CHAPTERS[activeIdx] || SHOWREEL_CHAPTERS[0];
    const nextCh = SHOWREEL_CHAPTERS[(activeIdx + 1) % SHOWREEL_CHAPTERS.length];

    const chapterLen = ch.endTime - ch.startTime;
    const chapterProgress = Math.min(1, Math.max(0, (currentTime - ch.startTime) / chapterLen));

    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, width, height);

    const drawCover = (
      img: HTMLImageElement | undefined,
      zoomProgress: number,
      alpha: number,
      panDir: number
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const baseScale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const scale = baseScale * (1 + zoomProgress * 0.085);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const pan = (zoomProgress - 0.5) * 28 * panDir;
      ctx.drawImage(img, (width - drawW) / 2 + pan, (height - drawH) / 2, drawW, drawH);
      ctx.restore();
    };

    const curImg = imagesRef.current[ch.id];
    const nxtImg = imagesRef.current[nextCh.id];
    const remaining = ch.endTime - currentTime;

    if (hasStarted && remaining < 1.1 && remaining >= 0) {
      const blend = 1 - remaining / 1.1;
      drawCover(curImg, chapterProgress, 1, activeIdx % 2 === 0 ? 1 : -1);
      drawCover(nxtImg, 0, blend, (activeIdx + 1) % 2 === 0 ? 1 : -1);
    } else {
      drawCover(curImg, hasStarted ? chapterProgress : 0, 1, activeIdx % 2 === 0 ? 1 : -1);
    }

    // Subtle warm bronze light sweep
    const flareX = width * (0.25 + Math.sin(currentTime * 0.5) * 0.25 + 0.25);
    const flare = ctx.createRadialGradient(flareX, height * 0.25, 10, flareX, height * 0.25, 420);
    flare.addColorStop(0, 'rgba(181, 139, 88, 0.16)');
    flare.addColorStop(1, 'rgba(181, 139, 88, 0)');
    ctx.fillStyle = flare;
    ctx.fillRect(0, 0, width, height);
  }, [currentTime, activeIdx, hasStarted, localVideoUrl]);

  // Sync local uploaded <video>
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !localVideoUrl) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted, localVideoUrl]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const selectChapter = (idx: number, autoplay = true) => {
    if (localVideoUrl) {
      setLocalVideoUrl(null);
      setLocalVideoDuration(0);
    }
    const target = SHOWREEL_CHAPTERS[idx];
    if (!target) return;
    setActiveIdx(idx);
    setCurrentTime(target.startTime);
    setHasStarted(true);
    if (autoplay) setIsPlaying(true);
  };

  const togglePlay = () => {
    setHasStarted(true);
    setIsPlaying((prev) => !prev);
  };

  const handleLocalVideoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    const url = URL.createObjectURL(file);
    setLocalVideoUrl(url);
    setHasStarted(true);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const toggleFullscreen = async () => {
    if (!fullscreenRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await fullscreenRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restriction
    }
  };

  const formatTime = (secs: number) => {
    const whole = Math.floor(secs);
    const m = Math.floor(whole / 60);
    const s = whole % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPercent = Math.min(100, (currentTime / effectiveDuration) * 100);

  return (
    <section
      id="showreel"
      ref={sectionRef}
      aria-label="Kinetic Studio Reel Deck"
      className="relative z-30 bg-[#101010] pb-20 md:pb-28"
    >
      <div ref={stageCardRef} className="mx-auto -mt-12 max-w-[1360px] px-4 md:-mt-16 md:px-10">
        <div className="border border-[#F3F0E9]/12 bg-[#141413] p-6 shadow-2xl md:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Kinetic Typographic Reel Index */}
            <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between text-xs text-[#B58B58]">
                  <span className="font-medium tracking-[0.2em] uppercase">
                    Studio Reel Anthology
                  </span>
                  <span className="text-[#77766F] tabular-nums">
                    {formatTime(currentTime)} / {formatTime(effectiveDuration)}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F0E9] md:text-4xl">
                  Six Disciplines in Motion.
                </h2>

                {/* Interactive Kinetic Chapter List */}
                <div className="mt-7 divide-y divide-[#F3F0E9]/10 border-y border-[#F3F0E9]/10">
                  {SHOWREEL_CHAPTERS.map((chapter, idx) => {
                    const isCurrent = !localVideoUrl && activeIdx === idx;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => selectChapter(idx, true)}
                        onMouseEnter={() => {
                          if (!isPlaying && !localVideoUrl) {
                            setActiveIdx(idx);
                            setCurrentTime(chapter.startTime);
                          }
                        }}
                        className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 cursor-pointer ${
                          isCurrent ? 'text-[#F3F0E9]' : 'text-[#77766F] hover:text-[#F3F0E9]'
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={`text-xs font-semibold tabular-nums transition-colors ${
                              isCurrent ? 'text-[#B58B58]' : 'text-[#77766F]'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate font-display text-base font-semibold md:text-lg">
                            {chapter.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[11px] tabular-nums">
                            {formatTime(chapter.startTime)}
                          </span>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isCurrent
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#B58B58]'
                                : 'opacity-0 group-hover:opacity-100'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimalist Studio Controls */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2.5 bg-[#B58B58] px-5 py-3 text-xs font-semibold tracking-wider text-[#101010] uppercase transition-colors hover:bg-[#CCA473] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Pause Reel</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{hasStarted ? 'Resume Reel' : 'Play Master Reel'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted ? 'Unmute ambient score' : 'Mute ambient score'}
                  className="inline-flex items-center gap-2 border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-xs font-medium text-[#F3F0E9]/85 transition-colors hover:border-[#B58B58] hover:text-[#B58B58] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sound Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#B58B58]" aria-hidden="true" />
                      <span>Score Live</span>
                    </>
                  )}
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleLocalVideoUpload}
                  className="hidden"
                  aria-label="Preview local showreel video file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-xs font-medium text-[#F3F0E9]/80 transition-colors hover:border-[#B58B58] hover:text-[#B58B58] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Load File</span>
                </button>
              </div>
            </div>

            {/* Right Column: 3D Stacked Cinema Frame Deck */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div
                ref={fullscreenRef}
                className="relative py-4 md:px-6"
              >
                {/* Peeking Back Layer Left (Previous Frame in Depth) */}
                <button
                  type="button"
                  onClick={() =>
                    selectChapter(
                      (activeIdx - 1 + SHOWREEL_CHAPTERS.length) % SHOWREEL_CHAPTERS.length,
                      true
                    )
                  }
                  aria-label={`Jump to previous chapter: ${prevChapter.category}`}
                  className="absolute top-8 left-0 bottom-8 hidden w-16 overflow-hidden border border-[#F3F0E9]/10 bg-[#0A0A0A] opacity-40 transition-opacity hover:opacity-75 md:block cursor-pointer"
                  style={{ transform: 'perspective(900px) rotateY(14deg) scale(0.92)' }}
                >
                  <img
                    src={prevChapter.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>

                {/* Peeking Back Layer Right (Next Frame in Depth) */}
                <button
                  type="button"
                  onClick={() =>
                    selectChapter((activeIdx + 1) % SHOWREEL_CHAPTERS.length, true)
                  }
                  aria-label={`Jump to next chapter: ${nextChapter.category}`}
                  className="absolute top-8 right-0 bottom-8 hidden w-16 overflow-hidden border border-[#F3F0E9]/10 bg-[#0A0A0A] opacity-40 transition-opacity hover:opacity-75 md:block cursor-pointer"
                  style={{ transform: 'perspective(900px) rotateY(-14deg) scale(0.92)' }}
                >
                  <img
                    src={nextChapter.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>

                {/* Foreground Active Cinema Projection Frame with 3D Pointer Tilt */}
                <div
                  ref={tiltFrameRef}
                  data-cursor="PLAY"
                  onMouseMove={(e) => {
                    if (
                      isFullscreen ||
                      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
                      !tiltFrameRef.current
                    ) {
                      return;
                    }
                    const rect = e.currentTarget.getBoundingClientRect();
                    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
                    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
                    gsap.to(tiltFrameRef.current, {
                      rotateX: rx,
                      rotateY: ry,
                      transformPerspective: 1000,
                      duration: 0.35,
                      ease: 'power2.out',
                    });
                  }}
                  onMouseLeave={() => {
                    if (!tiltFrameRef.current) return;
                    gsap.to(tiltFrameRef.current, {
                      rotateX: 0,
                      rotateY: 0,
                      duration: 0.55,
                      ease: 'power3.out',
                    });
                  }}
                  className="relative z-10 overflow-hidden border border-[#F3F0E9]/20 bg-[#0A0A0A] shadow-2xl will-change-transform"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {localVideoUrl ? (
                      <video
                        ref={videoRef}
                        src={localVideoUrl}
                        poster="/src/assets/images/hero_cinema_production_1796619080778.jpg"
                        onLoadedMetadata={(e) => setLocalVideoDuration(e.currentTarget.duration)}
                        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                        onEnded={() => setIsPlaying(false)}
                        playsInline
                        onClick={togglePlay}
                        className="h-full w-full object-cover cursor-pointer"
                      />
                    ) : (
                      <canvas
                        ref={canvasRef}
                        onClick={togglePlay}
                        aria-label="Frame Theory active reel projection"
                        className="h-full w-full object-cover cursor-pointer"
                      />
                    )}

                    {/* Fallback poster behind canvas before interaction */}
                    {!hasStarted && !localVideoUrl && (
                      <img
                        src={activeChapter.image}
                        alt={activeChapter.title}
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
                      />
                    )}

                    {/* Measured Gradient Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-transparent to-[#101010]/40" />

                    {/* Top Minimal Overlay */}
                    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4">
                      <span className="text-[11px] font-medium tracking-[0.18em] text-[#B58B58] uppercase">
                        {localVideoUrl ? 'Local Master File' : activeChapter.category}
                      </span>

                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                        className="inline-flex h-8 w-8 items-center justify-center border border-[#F3F0E9]/20 bg-[#101010]/65 text-[#F3F0E9] transition-colors hover:border-[#B58B58] hover:text-[#B58B58] cursor-pointer"
                      >
                        {isFullscreen ? (
                          <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {/* Center Play Overlay when Paused */}
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Play Studio Reel"
                        className="absolute inset-0 z-10 flex items-center justify-center bg-[#101010]/20 transition-colors hover:bg-[#101010]/10 cursor-pointer"
                      >
                        <span className="flex h-16 w-16 items-center justify-center border border-[#F3F0E9]/45 bg-[#101010]/80 text-[#F3F0E9] backdrop-blur-md transition-transform duration-200 hover:scale-110 hover:border-[#B58B58] hover:bg-[#B58B58] hover:text-[#101010]">
                          <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                        </span>
                      </button>
                    )}

                    {/* Bottom Chapter Narrative */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 px-5">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={localVideoUrl ? 'local' : activeChapter.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25 }}
                        >
                          <p className="font-display text-xl font-bold text-[#F3F0E9] md:text-2xl">
                            {localVideoUrl ? 'Studio Master Screening' : activeChapter.title}
                          </p>
                          <p className="mt-1 max-w-md text-xs text-[#F3F0E9]/80">
                            {localVideoUrl
                              ? 'Local video preview active'
                              : activeChapter.caption}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Sleek Continuous Hairline Progress Edge */}
                    <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-[#F3F0E9]/15">
                      <div
                        className="h-full bg-[#B58B58] transition-[width] duration-100 ease-linear"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
