/* ARQUIVO: src/components/fishing-game.js */
/* VERSÃO: MASTER ESTÁVEL - LÓGICA ORIGINAL + VISUAL NOVO (SEM ERROS DE SINTAXE) */

import React, { useState, useRef, useEffect } from 'react';
import '../css/style.css';
import '../css/fishing-game.css';

// ==================================================================================
// 1. CONFIGURAÇÕES GLOBAIS
// ==================================================================================
const SWIM_SPEED = 20;
const TURN_DELAY_MIN = 1000;
const TURN_DELAY_MAX = 2000;

// Tempos da Animação do Anzol
const CAST_TIME = 2000;
const WAIT_TIME = 500;
const TENSION_TIME = 1000;
const REEL_TIME = 4000;

const FishingGame = () => {
    // ==============================================================================
    // 2. ESTADOS E HOOKS (LÓGICA ORIGINAL)
    // ==============================================================================
    const containerRef = useRef(null);
    const [score, setScore] = useState(0); 
    const [seconds, setSeconds] = useState(0); 
    const [isActive, setIsActive] = useState(true); 
    const [gameState, setGameState] = useState('start'); 
    const [levelIndex, setLevelIndex] = useState(0);
    const [fishes, setFishes] = useState([]);

    const [currentWord, setCurrentWord] = useState("");
    const [currentEmoji, setCurrentEmoji] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [caughtFishChar, setCaughtFishChar] = useState(null); 

    const [rodState, setRodState] = useState('idle'); 
    const [rodTipPos, setRodTipPos] = useState({ x: 0, y: 0 }); 
    const [hookPos, setHookPos] = useState({ x: 0, y: 0 });     
    const [targetPos, setTargetPos] = useState({ x: 0, y: 0 }); 
    const [controlPoint, setControlPoint] = useState({ x: 0, y: 0 }); 

    const [catHappy, setCatHappy] = useState(false);
    const [catSad, setCatSad] = useState(false);
    const [catBlink, setCatBlink] = useState(false);
    const [catEarLeft, setCatEarLeft] = useState(false);
    const [catEarRight, setCatEarRight] = useState(false);

    const [boatStyle, setBoatStyle] = useState({
        transform: 'translateY(15px) rotate(0deg)',
        transition: 'transform 3s ease-in-out',
        transformOrigin: 'center 280px'
    });

    const levels = [
        { word: "BOLA", emoji: "⚽" }, { word: "GATO", emoji: "🐱" },
        { word: "PATO", emoji: "🦆" }, { word: "CASA", emoji: "🏠" },
        { word: "UVA", emoji: "🍇" }, { word: "LUA", emoji: "🌙" },
        { word: "SOL", emoji: "☀️" }, { word: "RATO", emoji: "🐭" },
        { word: "FACA", emoji: "🔪" }, { word: "DADO", emoji: "🎲" },
        { word: "BOCA", emoji: "👄" }
    ];

    // --- Movimento do Barco ---
    useEffect(() => {
        let timeoutId;
        const animateBoatRandomly = () => {
            const duration = 2500 + Math.random() * 3000;
            const angle = (Math.random() * 40) - 20; 
            const depth = 10 + Math.random() * 25; 

            setBoatStyle({
                transform: `translateY(${depth}px) rotate(${angle}deg)`,
                transition: `transform ${duration}ms ease-in-out`,
                transformOrigin: 'center 280px'
            });
            timeoutId = setTimeout(animateBoatRandomly, duration);
        };
        animateBoatRandomly();
        return () => clearTimeout(timeoutId);
    }, []);

    // --- Timer (CORRIGIDO) ---
    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        const displayHours = hours > 0 ? `${hours}:` : '';
        const displayMinutes = hours > 0 && minutes < 10 ? `0${minutes}` : minutes;
        const displaySeconds = secs < 10 ? `0${secs}` : secs;
        return `${displayHours}${displayMinutes}:${displaySeconds}`;
    };

    // Idle do Gato
    useEffect(() => {
        if (!isActive) return;
        const interval = setInterval(() => {
            if (!catHappy && !catSad) {
                const r = Math.random();
                if (r < 0.3) { setCatBlink(true); setTimeout(() => setCatBlink(false), 200); }
                else if (r < 0.6) { setCatEarLeft(true); setTimeout(() => setCatEarLeft(false), 300); }
                else { setCatEarRight(true); setTimeout(() => setCatEarRight(false), 300); }
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [isActive, catHappy, catSad]);

    // Timer Interval
    useEffect(() => {
        let interval = null;
        if (isActive && seconds < 35940) {
            interval = setInterval(() => {
                setSeconds((prevSeconds) => prevSeconds + 1);
            }, 1000);
        } else if (!isActive && seconds !== 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, seconds]);

    // ================================================================================
    // 3. EFEITOS E CSS DINÂMICO (VISUAL NOVO + ANIMAÇÕES ANTIGAS)
    // ================================================================================
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = `
      /* --- ESTRUTURA GERAL --- */
      .game-container { position: relative; width: 100vw; height: 100vh; overflow: hidden; background-color: #87CEEB; }
      
      /* CAMADA DE FUNDO */
      .world-layer { position: absolute; inset: 0; z-index: 0; pointer-events: none; display: flex; flex-direction: column; }
      
      /* VISUAL NOVO: CÉU 30% / MAR 70% COM GRADIENTE */
      .sky-area { flex: 3; position: relative; background: linear-gradient(to bottom, #4FC3F7 0%, #B3E5FC 100%); overflow: hidden; }
      .sea-background { flex: 7; position: relative; background: linear-gradient(to bottom, #29B6F6 0%, #0288D1 60%, #01579B 100%); }
      
      /* CAMADA DE JOGO */
      .gameplay-layer { position: absolute; inset: 0; z-index: 10; pointer-events: none; }
      /* PEIXES: Restritos ao mar */
      .fish-zone { position: absolute; top: 30%; left: 0; width: 100%; height: 70%; overflow: hidden; }
      
      .boat-container, .fish-btn { pointer-events: auto !important; }
      .foreground-layer { position: absolute; bottom: 0; left: 0; width: 100%; height: 12vh; z-index: 20; pointer-events: none; opacity: 0.6; }

      /* --- UI --- */
      .hud { position: absolute; top: 1.5rem; width: 100%; display: flex; justify-content: flex-end; padding-right: 10rem; gap: 1.5rem; font-size: 1.5rem; font-weight: bold; z-index: 100; pointer-events: none; }
      .thought-bubble { background: white; padding: 30px 50px; border-radius: 50%; border: 2px solid #333; position: relative; min-width: 20px; text-align: center; box-shadow: 4px 4px 0px rgba(0,0,0,0.1); }
      .thought-dots-connector { position: absolute; bottom: -40px; left: 40%; display: flex; flex-direction: column; align-items: center; gap: 5px; }
      .dot { background: white; border: 2px solid #333; border-radius: 50%; }
      .dot1 { width: 15px; height: 15px; } .dot2 { width: 10px; height: 10px; } .dot3 { width: 6px; height: 6px; } 

      /* --- AMBIENTE --- */
      .horizon-mist { position: absolute; bottom: 0; left: 0; width: 100%; height: 15vh; background: linear-gradient(to top, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 100%); pointer-events: none; z-index: 3; }
      
      /* ONDAS COM PARALAXE */
      @keyframes move-wave { 
          0% { transform: translate3d(-90px,0,0); } 
          100% { transform: translate3d(85px,0,0); } 
      }
      .wave-use { animation: move-wave 20s linear infinite alternate; }
      @keyframes seaLevel { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(10px); } }
      .sea-motion { animation: seaLevel 6s ease-in-out infinite; }
      @keyframes flowCurrent { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

      /* --- ANIMAÇÕES ORIGINAIS DO JOGO (PRESERVADAS) --- */
      @keyframes tailWag { 0% { transform: rotate(15deg); } 100% { transform: rotate(-15deg); } }
      @keyframes tailWagFast { 0% { transform: rotate(25deg); } 100% { transform: rotate(-25deg); } } 
      @keyframes floatY { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
      
      @keyframes rodCast { 0% { transform: rotate(0deg); } 30% { transform: rotate(-20deg); } 100% { transform: rotate(10deg); } }
      .boat-container.casting #fishing-rod { animation: rodCast 0.5s ease-out forwards; transform-origin: 320px 215px; }

      @keyframes catTailWag { 0% { transform: rotate(0deg); } 100% { transform: rotate(5deg); } }
      
      /* SOL NEON E NUVENS (NOVO VISUAL) */
      @keyframes sunNeonGlow { 0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8)); } 50% { filter: drop-shadow(0 0 20px rgba(255, 255, 0, 1)); } }
      @keyframes spinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes spinCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      @keyframes corePulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
      @keyframes rayStretch { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.4); } }
      
      @keyframes moveCloud { from { transform: translateX(110vw); } to { transform: translateX(-150%); } }
      .cloud-svg-base { position: absolute; pointer-events: none; }

      @keyframes finWaveSlow { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(15deg); } }
      @keyframes finWaveFast { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(25deg); } } 
      @keyframes dorsalFinWave { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(5deg); } }

      @keyframes mouthOpenClose { 
          0%, 90%, 100% { d: path("M 20,40 Q 24,42 28,40"); }
          95%           { d: path("M 20,40 Q 24,46 28,40"); }
      }
    `;
        document.head.appendChild(styleSheet);

        if (gameState === 'start') {
            setCurrentWord(levels[0].word);
            setCurrentEmoji(levels[0].emoji);
        }
        return () => document.head.removeChild(styleSheet);
    }, []);

    // Lógica do Barco
    useEffect(() => {
        let timeoutId;
        const animateBoatRandomly = () => {
            const duration = 2500 + Math.random() * 3000; 
            const angle = (Math.random() * 40) - 20; 
            const depth = 10 + Math.random() * 25; 

            setBoatStyle({
                transform: `translateY(${depth}px) rotate(${angle}deg)`,
                transition: `transform ${duration}ms ease-in-out`,
                transformOrigin: 'center 280px'
            });
            timeoutId = setTimeout(animateBoatRandomly, duration);
        };
        animateBoatRandomly();
        return () => clearTimeout(timeoutId);
    }, []);

    // Idle do Gato
    useEffect(() => {
        if (!isActive) return;
        const interval = setInterval(() => {
            if (!catHappy && !catSad) {
                const r = Math.random();
                if (r < 0.3) { setCatBlink(true); setTimeout(() => setCatBlink(false), 200); }
                else if (r < 0.6) { setCatEarLeft(true); setTimeout(() => setCatEarLeft(false), 300); }
                else { setCatEarRight(true); setTimeout(() => setCatEarRight(false), 300); }
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [isActive, catHappy, catSad]);

    // ================================================================================
    // 4. LÓGICA DO JOGO (ORIGINAL)
    // ================================================================================
    const planNextMove = (currentLeft, currentTop) => {
        const nextLeft = Math.random() * 80 + 10;
        const nextTop = Math.random() * 80 + 10; // Mantém dentro da Fish Zone
        const dx = nextLeft - currentLeft;
        const dy = nextTop - currentTop;
        const distance = Math.hypot(dx, dy);
        const duration = Math.max((distance * 10) / SWIM_SPEED, 3);
        const direction = nextLeft > currentLeft ? 1 : -1;
        return { left: nextLeft, top: nextTop, duration, direction };
    };

    const handleFishTransitionEnd = (fishId) => {
        setFishes(currentFishes => {
            return currentFishes.map(fish => {
                if (fish.id !== fishId) return fish;
                if (fish.caught) return fish;
                if (fish.scared) {
                    const move = planNextMove(parseFloat(fish.left), parseFloat(fish.top));
                    setTimeout(() => executeMove(fishId, move), 200);
                    return { ...fish, scared: false, shake: false };
                }
                const currentL = parseFloat(fish.left);
                const currentT = parseFloat(fish.top);
                const move = planNextMove(currentL, currentT);
                const thinkingTime = Math.random() * (TURN_DELAY_MAX - TURN_DELAY_MIN) + TURN_DELAY_MIN;
                setTimeout(() => { executeMove(fishId, move); }, thinkingTime);
                return { ...fish, direction: move.direction };
            });
        });
    };

    const executeMove = (fishId, move) => {
        setFishes(prev => prev.map(f => {
            if (f.id !== fishId || f.caught || f.scared) return f;
            return { ...f, left: `${move.left}%`, top: `${move.top}%`, transitionTime: `${move.duration}s` };
        }));
    };

    const loadLevel = (index) => {
        const levelData = levels[index];
        setCurrentWord(levelData.word); setCurrentEmoji(levelData.emoji); setCurrentIndex(0);
        const letters = levelData.word.split('');
        const distractors = ['X', 'Z', 'M', 'R', 'S', 'J', 'B', 'P', 'L', 'V'];
        const mix = [...letters, ...distractors.slice(0, 6)].sort(() => Math.random() - 0.5);
        const initialFishes = mix.map((char, i) => ({
            id: i, char: char, caught: false, shake: false, scared: false,
            left: `${Math.random() * 80 + 10}%`, top: `${Math.random() * 80 + 10}%`,
            direction: Math.random() > 0.5 ? 1 : -1, transitionTime: '0s',
        }));
        setFishes(initialFishes);
        setGameState('playing'); setIsActive(true); setRodState('idle');
        setCatHappy(false); setCatSad(false); setCaughtFishChar(null);
        setTimeout(() => {
            initialFishes.forEach(f => {
                const move = planNextMove(parseFloat(f.left), parseFloat(f.top));
                executeMove(f.id, move);
            });
        }, 100);
    };

    const startGame = () => {
        setScore(0);
        setSeconds(0); 
        setLevelIndex(0);
        loadLevel(0);
    };

    const nextLevel = () => {
        if (levelIndex + 1 < levels.length) {
            setLevelIndex(prev => prev + 1);
            loadLevel(levelIndex + 1);
        } else {
            setGameState('game_over');
            setIsActive(false);
        }
    };

    const handleWaterClick = (e) => {
        if (gameState !== 'playing' || rodState !== 'idle') return;
        setCaughtFishChar(null);
        const containerRect = containerRef.current.getBoundingClientRect();

        // Barco em 22% (topo do mar)
        const rodX = containerRect.width - (containerRect.width * 0.15) - 130;
        const rodY = containerRect.height * 0.22; 

        const clickX = e.clientX - containerRect.left;
        const clickY = e.clientY - containerRect.top;

        setRodTipPos({ x: rodX, y: rodY });
        setTargetPos({ x: clickX, y: clickY });

        setHookPos({ x: rodX, y: rodY });
        setRodState('casting');

        requestAnimationFrame(() => {
            setTimeout(() => {
                setHookPos({ x: clickX, y: clickY });
                setControlPoint({ x: (rodX + clickX) / 2, y: rodY + 150 });
            }, 10);
        });

        setTimeout(() => {
            setRodState('waiting');
            checkCollision(clickX, clickY);

            setTimeout(() => {
                setRodState('tension');
                setControlPoint({ x: (rodX + clickX) / 2, y: (rodY + clickY) / 2 });
                setTimeout(() => {
                    setRodState('reeling');
                    setHookPos({ x: rodX, y: rodY });
                    setTimeout(() => {
                        setRodState('idle');
                        setCaughtFishChar(null);
                    }, REEL_TIME);
                }, TENSION_TIME);
            }, WAIT_TIME);
        }, CAST_TIME);
    };

    const checkCollision = (hookX, hookY) => {
        let hitFish = null;
        const HIT_RADIUS = 30; 
        const MOUTH_OFFSET_X = 45; 

        const fishElements = document.getElementsByClassName('fish-btn');
        const containerRect = containerRef.current.getBoundingClientRect();

        for (let fishEl of fishElements) {
            const rect = fishEl.getBoundingClientRect();
            const fishId = parseInt(fishEl.getAttribute('data-id'));
            const fishData = fishes.find(f => f.id === fishId);

            if (fishData && !fishData.caught) {
                const fishCenterX = (rect.left + rect.width / 2) - containerRect.left;
                const fishCenterY = (rect.top + rect.height / 2) - containerRect.top;
                const mouthX = fishCenterX + (fishData.direction * MOUTH_OFFSET_X);
                const mouthY = fishCenterY;

                if (Math.hypot(mouthX - hookX, mouthY - hookY) < HIT_RADIUS) {
                    hitFish = fishData;
                    setHookPos({ x: mouthX, y: mouthY });
                    processCatch(hitFish);
                    return; 
                }
            }
        }

        if (!hitFish && navigator.vibrate) navigator.vibrate(300);
    };

    const processCatch = (fish) => {
        const fishDirection = fish.direction;

        if (fish.char === currentWord[currentIndex]) {
            setScore(prev => prev + 10);
            setCatHappy(true); setTimeout(() => setCatHappy(false), 2500);
            setCaughtFishChar({ char: fish.char, direction: fishDirection });

            setFishes(prev => prev.map(f => f.id === fish.id ? { ...f, caught: true } : f));
            const next = currentIndex + 1;
            setCurrentIndex(next);

            if (next >= currentWord.length) {
                setIsActive(false);
                setTimeout(() => setGameState('level_complete'), 1500);
            }
        } else {
            setCatSad(true); setTimeout(() => setCatSad(false), 2500);
            setFishes(prev => prev.map(f => {
                if (f.id === fish.id) {
                    const currentL = parseFloat(f.left); const currentT = parseFloat(f.top);
                    const escapeL = Math.max(5, Math.min(95, currentL + (Math.random() > 0.5 ? 30 : -30)));
                    const escapeT = Math.max(10, Math.min(80, currentT + (Math.random() > 0.5 ? 20 : -20)));
                    const escDir = escapeL > currentL ? 1 : -1;
                    return { ...f, shake: true, scared: true, left: `${escapeL}%`, top: `${escapeT}%`, direction: escDir, transitionTime: '0.4s' };
                }
                return f;
            }));
        }
    };

    // ================================================================================
    // 5. RENDERIZADORES
    // ================================================================================

    const renderCat = () => {
        let mouthPath = "M35,68 Q40,71 45,68";
        if (catHappy) mouthPath = "M25,65 Q40,85 55,65";
        else if (catSad) mouthPath = "M25,75 Q40,60 55,75";

        return (
            <g id="cat-cartoon" transform="translate(150, 140)">
                <path className="cat-tail" d="M5,100 C-15,80 5,40 30,40 C45,40 50,55 40,65" stroke="#455A64" strokeWidth="8" fill="none" strokeLinecap="round" style={{ animation: 'catTailWag 3s infinite alternate ease-in-out', transformOrigin: '10px 90px' }} />
                <ellipse cx="40" cy="55" rx="38" ry="32" fill="#455A64" />
                <path d="M15,35 L5,10 L35,25 Z" fill="#455A64" style={{ transform: catEarLeft ? 'rotate(-10deg)' : 'none', transition: '0.1s', transformOrigin: '20px 30px' }} />
                <path d="M65,35 L75,10 L45,25 Z" fill="#455A64" style={{ transform: catEarRight ? 'rotate(10deg)' : 'none', transition: '0.1s', transformOrigin: '60px 30px' }} />
                <path d="M18,33 L10,17 L30,27 Z" fill="#78909C" /><path d="M62,33 L70,17 L50,27 Z" fill="#78909C" />
                <ellipse cx="25" cy="50" rx="6" ry="8" fill="#F5F5F5" /> <ellipse cx="55" cy="50" rx="6" ry="8" fill="#F5F5F5" />
                <circle cx="22" cy="52" r="3" fill="#263238" /> <circle cx="52" cy="52" r="3" fill="#263238" />
                <rect x="18" y="42" width="14" height={catBlink ? 16 : 0} fill="#455A64" style={{ transition: 'height 0.1s' }} />
                <rect x="48" y="42" width="14" height={catBlink ? 16 : 0} fill="#455A64" style={{ transition: 'height 0.1s' }} />
                <path d="M38,57 L42,57 L40,60 Z" fill="#FFAB91" />
                <path d={mouthPath} stroke="#F5F5F5" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
        );
    };

    const renderFishSVG = (fish) => {
        const mouthSpeed = 2 + Math.random() * 3;
        const eyeScale = (fish.scared || fish.caught) ? 1.2 : 1;
        const irisCX = (fish.scared || fish.caught) ? 25 : 23;

        return (
            <svg viewBox="0 0 130 70" className="fish-svg" style={{ overflow: 'visible' }}>
                <g transform="translate(90, 35) scale(1.1, 0.7)">
                    <path d="M0,0 L35,-25 L25,0 L35,25 Z" fill="#F57C00" stroke="#E65100" strokeWidth="2" style={{ transformOrigin: '0 0', animation: 'tailWag 0.3s infinite alternate ease-in-out' }} />
                </g>
                <path d="M 45,15 Q 55,-8 80,18 L 70,22 Z" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'dorsalFinWave 3s infinite ease-in-out', transformOrigin: 'bottom' }} />
                <path d="M 50,56 Q 58,70 78,56 L 68,52 Z" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'finWaveSlow 3s infinite ease-in-out', transformOrigin: 'top' }} />
                <path d="M15,35 L30,20 Q60,5 100,35 Q60,65 30,50 Z" fill="#FF9800" stroke="#E65100" strokeWidth="2" />
                <path d="M38,36 Q48,26 58,36" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'finWaveSlow 3s infinite ease-in-out', transformOrigin: '38px 36px' }} />
                <g style={{ transform: `scale(${eyeScale})`, transformOrigin: '25px 30px', transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
                    <circle cx="25" cy="30" r="5" fill="white" stroke="#333" />
                    <circle cx={irisCX} cy="30" r="2" fill="black" />
                </g>
                <path fill="none" stroke="#E65100" strokeWidth="2" strokeLinecap="round" style={{ animation: `mouthOpenClose ${mouthSpeed}s infinite` }} d="M 20,40 Q 24,42 28,40" />
                <text x="70" y="42" textAnchor="middle" fill="#333" fontSize="20" fontWeight="bold" fontFamily="Verdana" style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: fish.direction === 1 ? 'scaleX(-1)' : 'scaleX(1)' }}>
                    {fish.char}
                </text>
            </svg>
        );
    };

    return (
        <div className="game-container" ref={containerRef} onClick={handleWaterClick}>

            {/* HUD ATUALIZADO */}
            <div className="hud">
                <div>🪙 {score}</div>
                <div>⏱️ {formatTime(seconds)}</div>
            </div>

            {/* CAMADA DE FUNDO (Céu e Mar Gradiente) */}
            <div className="world-layer">
                
                {/* 1. CÉU (30% da tela) */}
                <div className="sky-area">
                    
                    {/* SOL COMPLEXO: 12 Pontas, Neon, Gradiente Amarelo->Laranja->Transparente */}
                    <div className="sun-container" style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', zIndex: 1 }}>
                        <svg viewBox="0 0 300 300" style={{ width: '120px', height: '120px', overflow: 'visible', animation: 'sunNeonGlow 3s ease-in-out infinite alternate' }}>
                            <defs>
                                <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#FFF700" stopOpacity="1" />
                                    <stop offset="60%" stopColor="#FF8C00" stopOpacity="0.8" />
                                    <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
                                </linearGradient>
                                
                                <radialGradient id="coreGradient" cx="50%" cy="50%" r="50%">
                                    <stop offset="20%" stopColor="#FFFFFF">
                                        <animate attributeName="stop-color" values="#FFFFFF;#FFFACD;#FFFFFF" dur="3s" repeatCount="indefinite" />
                                    </stop>
                                    <stop offset="100%" stopColor="#FFD700">
                                        <animate attributeName="stop-color" values="#FFD700;#FFA500;#FFD700" dur="5s" repeatCount="indefinite" />
                                    </stop>
                                </radialGradient>

                                <radialGradient id="cloudMistWhite" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                                    <stop offset="10%" stopColor="#FFFFFF" stopOpacity="0.95" />
                                    <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                                </radialGradient>
                                <radialGradient id="cloudMistGrey" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                                    <stop offset="10%" stopColor="#CFD8DC" stopOpacity="0.95" />
                                    <stop offset="70%" stopColor="#B0BEC5" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#B0BEC5" stopOpacity="0.0" />
                                </radialGradient>
                            </defs>

                            <g transform="translate(150, 150)">
                                {/* Raios MENORES (Atrás) */}
                                <g style={{ animation: 'spinCCW 40s linear infinite' }}>
                                    <g style={{ animation: 'rayStretch 3s ease-in-out infinite alternate-reverse' }}>
                                        {[0, 60, 120, 180, 240, 300].map(angle => (
                                            <polygon key={`s-${angle}`} points="0,-55 -8,0 8,0" fill="url(#rayGrad)" transform={`rotate(${angle + 30})`} />
                                        ))}
                                    </g>
                                </g>
                                {/* Raios MAIORES (Frente) */}
                                <g style={{ animation: 'spinCW 30s linear infinite' }}>
                                    <g style={{ animation: 'rayStretch 3s ease-in-out infinite alternate' }}>
                                        {[0, 60, 120, 180, 240, 300].map(angle => (
                                            <polygon key={`l-${angle}`} points="0,-75 -12,0 12,0" fill="url(#rayGrad)" transform={`rotate(${angle})`} />
                                        ))}
                                    </g>
                                </g>
                                {/* Núcleo do Sol */}
                                <circle cx="0" cy="0" r="45" fill="url(#coreGradient)" style={{ animation: 'corePulse 3s ease-in-out infinite' }} />
                            </g>
                        </svg>
                    </div>

                    {/* NUVENS DE BOLHAS (Estilo Névoa) */}
                    {(() => {
                        const BubbleCloud = ({ opacity }) => (
                            <g opacity={opacity}>
                                <ellipse cx="30" cy="30" rx="20" ry="15" fill="url(#cloudMistWhite)" />
                                <ellipse cx="50" cy="20" rx="25" ry="20" fill="url(#cloudMistWhite)" />
                                <ellipse cx="70" cy="30" rx="20" ry="15" fill="url(#cloudMistWhite)" />
                                <ellipse cx="50" cy="40" rx="35" ry="15" fill="url(#cloudMistGrey)" />
                            </g>
                        );
                        return (
                            <>
                                <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '15%', height: '60px', width: '100px', animation: 'moveCloud 50s linear infinite' }}>
                                    <BubbleCloud opacity="0.9" />
                                </svg>
                                <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '40%', height: '50px', width: '80px', animation: 'moveCloud 70s linear infinite', animationDelay: '-20s' }}>
                                    <BubbleCloud opacity="0.7" />
                                </svg>
                            </>
                        );
                    })()}
                    <div className="horizon-mist"></div>
                </div>

                {/* 2. MAR (70% da tela) com Ondas */}
                <div className="sea-background">
                    <div className="waves-container sea-motion" style={{ position: 'absolute', top: '-30px', width: '100%', height: '60px', zIndex: 4 }}>
                         <svg className="waves" viewBox="0 24 150 28" preserveAspectRatio="none">
                            <defs><path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" /></defs>
                            <g className="parallax">
                                <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(41, 182, 246, 0.7)" style={{animationDuration: '25s'}} className="wave-use" />
                                <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(3, 169, 244, 0.5)" style={{animationDuration: '20s'}} className="wave-use" />
                                <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(33, 150, 243, 0.3)" style={{animationDuration: '15s'}} className="wave-use" />
                            </g>
                         </svg>
                    </div>
                </div>
            </div>

            {/* CAMADA 1: GAMEPLAY */}
            <div className="gameplay-layer">
                <div className="right-group" style={{ position: 'absolute', right: '10%', top: '22%' }}>
                    <div className={`boat-container ${rodState !== 'idle' ? 'casting' : ''}`} style={boatStyle}>
                        <div className="thought-container-side" style={{ position: 'absolute', top: '-180px', left: '80px', zIndex: 25 }}>
                            <div className="thought-bubble">
                                <div style={{ fontSize: '30px' }}>{currentEmoji}</div>
                                <div className="word-slots" style={{ marginTop: '10px' }}>
                                    {currentWord.split('').map((c, i) => (
                                        <span key={i} className={`slot ${i < currentIndex ? 'filled' : ''}`}>{i < currentIndex ? c : '_'}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="thought-dots-connector">
                                <span className="dot dot1"></span><span className="dot dot2"></span><span className="dot dot3"></span>
                            </div>
                        </div>

                        <svg width="400" height="400" viewBox="0 0 400 400" className="boat-svg">
                             <path d="M80 230 L320 230 L280 290 H120 L80 230Z" fill="#824D28" stroke="#5D361B" strokeWidth="4" />
                             <rect x="195" y="100" width="10" height="130" fill="#5D361B" />
                             <path d="M185 110 L100 215 H185 V110Z" fill="#EB5757" stroke="#C0392B" strokeWidth="3" />
                             <path d="M210 120 L270 215 H210 V120Z" fill="#F2C94C" stroke="#D4AC0D" strokeWidth="3" />
                             {renderCat()}
                             <g id="fishing-rod">
                                <line x1="220" y1="215" x2="320" y2="100" stroke="#4E342E" strokeWidth="5" strokeLinecap="round" />
                                <ellipse cx="220" cy="215" rx="8" ry="6" fill="#333" transform="rotate(-40 220 215)" />
                             </g>
                             {rodState === 'idle' && (
                                <g transform="translate(320, 100) scale(0.6)">
                                    <path d="M0,0 L0,25 Q0,40 15,40 L18,32" stroke="#333" strokeWidth="3" fill="none" />
                                    <path d="M12,35 Q18,30 22,35 Q26,40 30,35" stroke="#FF5722" strokeWidth="5" fill="none" strokeLinecap="round" className="worm-wiggle" />
                                </g>
                            )}
                        </svg>
                    </div>
                </div>

                <div className="fish-zone">
                    {fishes.map(fish => !fish.caught && (
                        <div key={fish.id} data-id={fish.id} onTransitionEnd={() => handleFishTransitionEnd(fish.id)} 
                             className={`fish-btn ${fish.shake ? 'shake' : ''}`}
                             style={{ position: 'absolute', top: fish.top, left: fish.left, transition: fish.isResetting ? 'none' : `top ${fish.transitionTime} ease-in-out, left ${fish.transitionTime} ease-in-out`, transform: `translate(-50%, -50%) scaleX(${fish.direction === 1 ? -1 : 1})`, pointerEvents: 'auto' }}>
                            <div style={{ animation: fish.scared ? 'none' : 'floatY 2s ease-in-out infinite' }}>
                                {renderFishSVG(fish)}
                            </div>
                        </div>
                    ))}
                </div>

                <svg className="fishing-line-layer" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100, overflow: 'visible' }}>
                    {rodState !== 'idle' && (() => {
                         const startX = rodTipPos.x; 
                         const startY = rodTipPos.y; 
                         const currentHookX = (rodState === 'reeling') ? startX : hookPos.x;
                         const currentHookY = (rodState === 'reeling') ? startY : hookPos.y;
                         const midX = (startX + currentHookX) / 2;
                         const controlY = (rodState === 'casting') ? startY - 100 : (startY + currentHookY) / 2;

                         let charToShow = null; let fishDir = 1;
                         if (caughtFishChar) {
                            if (typeof caughtFishChar === 'object') { charToShow = caughtFishChar.char; fishDir = caughtFishChar.direction; } 
                            else { charToShow = caughtFishChar; }
                         }
                         const isRight = fishDir === 1;
                         const isReeling = rodState === 'reeling';
                         const targetRotation = isReeling ? (isRight ? -90 : 90) : 0;
                         const targetScale = isReeling ? 0.05 : 0.10;

                         return (
                             <g>
                                <path d={`M${startX},${startY} Q${midX},${controlY} ${currentHookX},${currentHookY}`} stroke="#333" strokeWidth="2" fill="none" />
                                <g style={{ transform: `translate(${currentHookX}px, ${currentHookY}px)` }}>
                                    <g transform="scale(0.6)">
                                       <path d="M0,0 L0,25 Q0,40 15,40 L18,32" stroke="#333" strokeWidth="3" fill="none" />
                                       {!charToShow && <path d="M12,35 Q18,30 22,35 Q26,40 30,35" stroke="#FF5722" strokeWidth="5" fill="none" strokeLinecap="round" className="worm-wiggle" />}
                                    </g>
                                    {charToShow && (
                                       <g style={{ transform: `rotate(${targetRotation}deg) scale(${targetScale})` }}>
                                          <g transform={isRight ? "scale(-1, 1)" : ""}>
                                             {renderFishSVG({ char: charToShow, caught: true, direction: 1 }, true)}
                                          </g>
                                       </g>
                                    )}
                                </g>
                             </g>
                         );
                    })()}
                </svg>
            </div>

            {/* CAMADA 2: ONDAS FRONTAIS */}
            <div className="foreground-layer">
                <div style={{ display: 'flex', width: '200%', height: '100%', animation: 'flowCurrent 8s linear infinite' }}>
                     <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '50%', height: '100%' }}>
                        <path d="M0,60 C300,0 900,120 1200,60 L1200,120 L0,120 Z" fill="rgba(255, 255, 255, 0.4)" />
                     </svg>
                     <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '50%', height: '100%' }}>
                        <path d="M0,60 C300,0 900,120 1200,60 L1200,120 L0,120 Z" fill="rgba(255, 255, 255, 0.4)" />
                     </svg>
                </div>
            </div>

            {/* MODAIS */}
            {gameState !== 'playing' && (
                <div className="overlay" style={{ zIndex: 2000 }}>
                    <div className="modal-card">
                        <h1>{gameState === 'start' ? '🎣 Pescaria ABC' : (gameState === 'game_over' ? 'Fim de Jogo!' : 'Muito Bem! 🌟')}</h1>
                        {gameState === 'level_complete' && <p>Palavra: <strong>{currentWord}</strong></p>}
                        {gameState === 'game_over' && <p>Placar: {score}</p>}
                        <button className="btn-primary" onClick={gameState === 'level_complete' ? nextLevel : startGame}>
                            {gameState === 'level_complete' ? 'Próximo Nível ▶️' : 'JOGAR ▶️'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FishingGame;