/* ARQUIVO: src/components/fishing-game.js */
/* VERSÃO: V7.0 - HORIZONTE ORGÂNICO CORRIGIDO (SURFACE WAVES) */
import React, { useState, useRef, useEffect, useMemo } from 'react';
import '../css/style.css';
import '../css/fishing-game.css';

// ==================================================================================
// 1. COMPONENTE DE SUPERFÍCIE DO MAR
// ==================================================================================
// [BLOCO A] SISTEMA DE ONDAS (Gradiente 3 Tons, Velocidade e Largura Ajustadas)
const WaveSystem = () => {
    // CONFIGURAÇÃO MANUAL DE CADA CAMADA (0 = Fundo/Trás, 5 = Frente/Superfície)
    const WAVE_LAYERS = [
        // CAMADA 0 (Longe/Escura - Integra com o fundo do mar)
        {
            top: "#012c88ee",  // Azul Petróleo Escuro (Quase sólido)
            mid: "#0281d6c0",  // Transição (70% visível)
            base: "#038be698"  // Abismo (34% visível - Transparente)
        },
        // CAMADA 1
        {
            top: "#023888ee",
            mid: "#0281d6c0",
            base: "#038be698"  // (41% visível)
        },
        // CAMADA 2
        {
            top: "#002897dc",
            mid: "#0281d6c2",
            base: "#038be698"  // (47% visível)
        },
        // CAMADA 3
        {
            top: "#03398ad5",  // Começa a clarear
            mid: "#0281d6c9",
            base: "#038be698"  // (40% visível)
        },
        // CAMADA 4 (Ciano Vibrante)
        {
            top: "#01338fe8",
            mid: "#0281d6bd",
            base: "#0174c098"  // (45% visível)
        },
        // CAMADA 5 (Frente/Espuma - A mais clara)
        {
            top: "#012569e7",  // Quase Branco/Espuma
            mid: "#0281d6c7",
            base: "#0065fc"  // (48% visível)
        }
    ];

    // Recalculando as ondas com base na nova estrutura (Velocidade e Altura Manuais)
    const waves = useMemo(() => {
        return Array.from({ length: 6 }).map((_, i) => {
            const isBack = i === 0;
            const widthScale = 300 - (i * 0);

            // 1. VELOCIDADE (Segundos por volta)
            const CUSTOM_SPEEDS = [
                41, // Camada 0 (Fundo - Bem lenta)
                35, // Camada 1
                25, // Camada 2
                18, // Camada 3
                13, // Camada 4
                9  // Camada 5 (Frente - Rápida)
            ];
            const duration = CUSTOM_SPEEDS[i];

            // 2. ALTURA (Tamanho vertical da onda)
            const CUSTOM_HEIGHTS = [
                70, // Camada 0
                75, // Camada 1
                80, // Camada 2
                90, // Camada 3
                98,  // Camada 4
                110  // Camada 5 (Frente)
            ];
            const height = CUSTOM_HEIGHTS[i];

            // 3. POSIÇÃO (Distância do topo)
            const top = (i * 10) - 0;

            const direction = isBack ? 'normal' : (Math.random() > 0.5 ? 'normal' : 'reverse');
            const opacity = isBack ? 1 : 0.9 - (i * 0.08);

            return {
                id: i,
                width: `${widthScale}%`,
                left: `${(100 - widthScale) / 2}%`,
                top: `${top}px`,
                height: `${height}px`,
                duration: `${duration}s`,
                direction,
                fill: `url(#waveGrad-${i})`, // Referência ao ID dinâmico
                opacity,
                zIndex: 10 + i
            };
        });
    }, []);

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
            <svg style={{ width: 0, height: 0, position: 'absolute' }}>
                <defs>
                    {/* [SISTEMA DE GRADIENTE DAS ONDAS] */}
                    {WAVE_LAYERS.map((palette, i) => {
                        const isBack = i === 0;

                        return (
                            <linearGradient key={i} id={`waveGrad-${i}`} x1="0" x2="0" y1="0" y2="1">
                                {/* TOM 1: TOPO (Cista da Onda) */}
                                <stop offset="0%" stopColor={palette.top} stopOpacity={isBack ? 1 : 0.95} />

                                {/* TOM 2: MEIO (Corpo da Onda - Define o volume) */}
                                <stop offset="50%" stopColor={palette.mid} stopOpacity={0.9} />

                                {/* TOM 3: BASE (Conexão com a camada de trás) */}
                                <stop offset="100%" stopColor={palette.base} stopOpacity={0.95} />
                            </linearGradient>
                        );
                    })}
                </defs>
            </svg>

            {waves.map((wave) => (
                <div key={wave.id} style={{
                    position: 'absolute',
                    top: wave.top,
                    left: wave.left,
                    width: wave.width,
                    height: wave.height,
                    zIndex: wave.zIndex,
                    opacity: wave.opacity,
                }}>
                    <div style={{
                        display: 'flex', width: '200%', height: '100%',
                        animation: `waveScroll ${wave.duration} linear infinite`,
                        animationDirection: wave.direction
                    }}>
                        {/* --- CÓPIA 1 (Início do Carrossel) --- */}
                        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" style={{ width: '50%', height: '100%' }}>
                            <path
                                fill={wave.fill}
                                d="M0,50 C200,30 300,70 500,50 C700,30 800,70 1000,50 L1000,100 L0,100 Z"
                                stroke={wave.fill}
                                strokeWidth="3"
                                strokeLinejoin="round"
                            />
                        </svg>

                        {/* --- CÓPIA 2 (Fim do Carrossel - Continuidade) --- */}
                        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" style={{ width: '50%', height: '100%' }}>
                            <path
                                fill={wave.fill}
                                d="M0,50 C200,30 300,70 500,50 C700,30 800,70 1000,50 L1000,100 L0,100 Z"

                                /* ADICIONAR AS MESMAS 3 LINHAS AQUI TAMBÉM: */
                                stroke={wave.fill}
                                strokeWidth="3"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
            ))}
        </div>
    );
};

// ==================================================================================
// 2. LÓGICA DO JOGO (INTEGRALMENTE RESTAURADA DA V3.5)
// ==================================================================================
// ==================================================================================
// CONFIGURAÇÕES DE TEMPO E VELOCIDADE DO ANZOL
// ==================================================================================
const SWIM_SPEED = 20;       // VELOCIDADE DO PEIXE: Quanto menor o número, mais rápido ele nada.
const TURN_DELAY_MIN = 3; // MUDANÇA DE DIREÇÃO (Mínimo): Tempo mínimo (ms) que o peixe nada reto antes de pensar em virar.
const TURN_DELAY_MAX = 9; // MUDANÇA DE DIREÇÃO (Máximo): Tempo máximo (ms) antes de virar.
const CAST_TIME = 2500;      // TEMPO DE VOO DO ANZOL: Quantos milissegundos o anzol demora para sair da vara e tocar na água.
const WAIT_TIME = 500;       // TEMPO DE "BARRIGA": Quanto tempo a linha fica frouxa (boiando) na água antes de esticar.
const TENSION_TIME = 500;   // TEMPO DE TENSÃO: Quanto tempo a linha fica esticada (reta) mostrando que "pegou algo" antes de recolher.
const REEL_TIME = 2500;      // TEMPO DE RECOLHIMENTO: Quanto tempo demora para o gato puxar o anzol da água de volta para o barco.
const FishingGame = () => {

    // PALETA DE CORES DO SOL (Edite aqui para ver o quadradinho)
    // O Sol pulsa entre a "Cor Base" e a "Cor Brilho".
    const BUBBLE_COLOR = "#ffffff00"; // COR DE FUNDO DO BALAO
    const SUN_THEME = {
        // 1. O CENTRO (Bolinha)
        coreBase: "#FFF9C4",  // Amarelo Creme (Repouso)
        coreBright: "#FFEB3B",  // Amarelo Vivo (Pulsando)

        // 2. A BORDA DO CENTRO
        innerBase: "#FFD54F",  // Amarelo Ouro
        innerBright: "#ff9307",  // Âmbar

        // 3. OS RAIOS (Pontas)
        rayBase: "#ffee0054",  // Amarelo (ponta do raio)
        rayMid: "#ffaf475d",  // Laranja Amarelado (Meio do raio)
        rayTip: "#fc9c1e4d",  // Laranja (inicio - vai ficar transparente)
    };

    // --- ESTADOS DO JOGO ATUALIZADOS ---
    const [score, setScore] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false); // Começa PAUSADO
    const [gameState, setGameState] = useState('menu'); // Novo estado inicial 'menu'
    const [gameMode, setGameMode] = useState(null); // 'PORT' ou 'MATH'
    const [levelIndex, setLevelIndex] = useState(0);
    const [fishes, setFishes] = useState([]);
    const [currentHint, setCurrentHint] = useState(""); // Guarda o texto da dica
    const [showHintText, setShowHintText] = useState(false); // Controla se o texto está visível

    // --- ESTADOS PEDAGÓGICOS ---
    const [currentWord, setCurrentWord] = useState("");
    const [currentEmoji, setCurrentEmoji] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [caughtFishChar, setCaughtFishChar] = useState(null);

    // --- SISTEMA DE SALVAR/CARREGAR (PERSISTÊNCIA) ---
    useEffect(() => {
        // Carrega o jogo ao abrir
        const savedData = localStorage.getItem('fishingGameSave');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            setScore(parsed.score || 0);
            // Opcional: Você pode carregar o nível também se quiser
        }
    }, []);

    useEffect(() => {
        // Salva sempre que pontuação muda
        localStorage.setItem('fishingGameSave', JSON.stringify({ score, levelIndex }));
    }, [score, levelIndex]);

    // --- HELPER: Seleciona a lista correta baseada no modo ---
    const getCurrentLevelList = () => {
        return gameMode === 'MATH' ? LEVELS_MATH : LEVELS_PORTUGUESE;
    };

    // --- ESTADOS DA FÍSICA ---
    const [rodState, setRodState] = useState('idle');
    const [rodTipPos, setRodTipPos] = useState({ x: 0, y: 0 });
    const [hookPos, setHookPos] = useState({ x: 0, y: 0 });
    const [lineControl, setLineControl] = useState({ x: 0, y: 0 });
    const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);
    const rodTipRef = useRef(null);
    const boatRef = useRef(null);
    const fishScalesRef = useRef({}); // Guarda a escala atual de cada peixe
    const [currentRotation, setCurrentRotation] = useState(0);
    const castStartTimeRef = useRef(null);
    const startCastPosRef = useRef({ x: 0, y: 0 });
    const targetCastPosRef = useRef({ x: 0, y: 0 });

    // --- BANCO DE DADOS DE NÍVEIS PORTUGUES ---
    const LEVELS_PORTUGUESE = [
        // --- NÍVEL 1: MONOSSÍLABAS (Fáceis/Visuais) ---
        { word: "SOL", emoji: "☀️", hint: "Ilumina o nosso dia e é quente." },
        { word: "MÃO", emoji: "✋", hint: "Tem cinco dedos e dá tchau." },
        { word: "PÉ", emoji: "🦶", hint: "Usamos para chutar a bola." },
        { word: "FLOR", emoji: "🌸", hint: "Tem perfume e cresce no jardim." },
        { word: "LÃ", emoji: "🧶", hint: "A ovelhinha nos dá para fazer casacos." },
        { word: "TREM", emoji: "🚂", hint: "Faz 'piuí' e anda nos trilhos." },

        // --- NÍVEL 2: DISSÍLABAS (Simples) ---
        { word: "BO-LA", emoji: "⚽", hint: "É redonda e usada no futebol." },
        { word: "GA-TO", emoji: "🐱", hint: "Faz miau e gosta de leite." },
        { word: "PA-TO", emoji: "🦆", hint: "Nada na lagoa e faz quá-quá." },
        { word: "CA-SA", emoji: "🏠", hint: "Lugar onde a família mora." },
        { word: "U-VA", emoji: "🍇", hint: "Fruta roxa ou verde que dá em cachos." },
        { word: "LU-A", emoji: "🌙", hint: "Aparece no céu à noite." },
        { word: "RA-TO", emoji: "🐭", hint: "Gosta de queijo e foge do gato." },
        { word: "FA-CA", emoji: "🔪", hint: "Cuidado! Serve para cortar alimentos." },
        { word: "DA-DO", emoji: "🎲", hint: "Tem pontinhos e usamos em jogos." },
        { word: "SA-PO", emoji: "🐸", hint: "Pula, é verde e come moscas." },
        { word: "PI-PA", emoji: "🪁", hint: "Voa alto no céu com o vento." },
        { word: "ME-SA", emoji: "🪑", hint: "Colocamos o prato em cima dela para comer." },
        { word: "LO-BO", emoji: "🐺", hint: "Parece um cachorro selvagem e uiva." },

        // --- NÍVEL 3: TRISSÍLABAS (Intermediário) ---
        { word: "BA-NA-NA", emoji: "🍌", hint: "Fruta amarela que o macaco gosta." },
        { word: "MA-CA-CO", emoji: "🐒", hint: "Gosta de pular de galho em galho e comer banana." },
        { word: "SA-PA-TO", emoji: "👞", hint: "Colocamos nos pés para sair." },
        { word: "CO-RU-JA", emoji: "🦉", hint: "Ave de olhos grandes e gosta de voar a noite." },
        { word: "GI-RA-FA", emoji: "🦒", hint: "Animal que tem o pescoço mais longo." },
        { word: "PI-PO-CA", emoji: "🍿", hint: "É feito de milho e comemos vendo filme." },
        { word: "TU-BA-RÃO", emoji: "🦈", hint: "Peixe grande com dentes afiados." },
        { word: "BA-LEI-A", emoji: "🐳", hint: "Maior peixe marinho." },
        { word: "CO-E-LHO", emoji: "🐰", hint: "É rapido e faz buracos no chão." },

        // --- NÍVEL 4: POLISSÍLABAS (Desafio) ---
        { word: "BOR-BO-LE-TA", emoji: "🦋", hint: "Era uma lagarta e criou asas coloridas." },
        { word: "E-LE-FAN-TE", emoji: "🐘", hint: "Tem uma tromba grande e orelhas enormes." },
        { word: "BI-CI-CLE-TA", emoji: "🚲", hint: "Usamos para pedalar e tem duas rodas." },
        { word: "CHO-CO-LA-TE", emoji: "🍫", hint: "Doce feito com sementes de cacau." },
        { word: "TAR-TA-RU-GA", emoji: "🐢", hint: "Animal cascudo e muito lento." },
        { word: "HI-PO-PÓ-TA-MO", emoji: "🦛", hint: "Animal grande e gosta de ficar na agua." },
        { word: "TE-LE-FO-NE", emoji: "☎️", hint: "Usamos para falar com alguem." },
    ];

    // --- BANCO DE DADOS DE NÍVEIS MATEMÁTICA ---
    const LEVELS_MATH = [
        // --- FASE 1: SOMA/SUBTRAÇÃO SIMPLES (1 DÍGITO) ---
        // Resposta 0 a 9
        { word: "2", emoji: "1 + 1", hint: "Se você tem uma moeda e ganha outra, fica com..." },
        { word: "4", emoji: "2 + 2", hint: "Dois dedos de uma mão mais dois da outra." },
        { word: "5", emoji: "8 - 3", hint: "Tenho 8 dedos e abaixo 3." },
        { word: "3", emoji: "2 + 1", hint: "O número que vem depois do dois." },
        { word: "0", emoji: "5 - 5", hint: "Se eu tenho 5 e tiro tudo, sobra nada." },
        { word: "7", emoji: "3 + 4", hint: "Conte 3 dedos mais 4 dedos." },
        { word: "9", emoji: "4 + 5", hint: "Quase dez, falta um só." },
        { word: "1", emoji: "3 - 2", hint: "Tenho três e tiro dois." },

        // --- FASE 2: SOMA/SUBTRAÇÃO (2 DÍGITOS - DEZENAS) ---
        // Respostas de 10 a 99 (A criança pesca o 1, depois o 0...)
        { word: "10", emoji: "5 + 5", hint: "Todos os dedos das duas mãos." },
        { word: "12", emoji: "10 + 2", hint: "Uma dezena mais dois." },
        { word: "20", emoji: "10 + 10", hint: "Duas dezenas juntas." },
        { word: "100", emoji: "50 + 50", hint: "Uma centena completa." },
        { word: "50", emoji: "25 + 25", hint: "." },
        { word: "99", emoji: "100 - 1", hint: "." },
        { word: "11", emoji: "5 + 6", hint: "." },

        // --- FASE 3: CENTENAS (3 DÍGITOS) ---
        { word: "100", emoji: "50 + 50", hint: "." },
        { word: "123", emoji: "100 + 23", hint: "." },
        { word: "200", emoji: "300 - 100", hint: "." },
        { word: "500", emoji: "250 + 250", hint: "." },

        // --- FASE 4: MILHARES (4 DÍGITOS - DESAFIO) ---
        { word: "1000", emoji: "500 + 500", hint: "." },
        { word: "1500", emoji: "800 + 700", hint: "." },

        // --- FASE 5: MULTIPLICAÇÃO E DIVISÃO (TABUADA) ---
        { word: "4", emoji: "2 x 2", hint: "." },
        { word: "6", emoji: "2 x 3", hint: "." },
        { word: "10", emoji: "2 x 5", hint: "." },
        { word: "9", emoji: "3 x 3", hint: "." },
        { word: "5", emoji: "10 ÷ 2", hint: "." },
        { word: "3", emoji: "9 ÷ 3", hint: "." },
        { word: "8", emoji: "4 x 2", hint: "." },
        { word: "12", emoji: "3 x 4", hint: "." },
    ];

    // --- HELPER FUNCTIONS ---
    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${hours > 0 ? hours + ':' : ''}${hours > 0 && minutes < 10 ? '0' + minutes : minutes}:${secs < 10 ? '0' + secs : secs}`;
    };

    // --- EFEITOS (Timers, Barco, Gato) ---
    useEffect(() => {
        let interval = null;
        if (isActive && seconds < 35940) interval = setInterval(() => setSeconds(s => s + 1), 1000);
        return () => clearInterval(interval);
    }, [isActive, seconds]);

    // --- MOTOR DE FÍSICA UNIFICADO (COM GIRO 3D SUAVE) ---
    useEffect(() => {
        let animationFrameId;

        const animateGameLoop = (time) => {
            // A. FÍSICA DO BARCO 
            if (boatRef.current) {
                const rotate = Math.sin(time * 0.0005) * 5;
                const drop = Math.sin(time * 0.001) * 10 + 30;
                boatRef.current.style.transform = `translateY(${drop}px) rotate(${rotate}deg)`;
                boatRef.current.style.transformOrigin = 'center 280px';
            }

            // B. FÍSICA DOS PEIXES 
            fishes.forEach(fish => {
                const fishInnerEl = document.querySelector(`.fish-btn[data-id="${fish.id}"] > div`);

                // [CORREÇÃO] Se o peixe foi pego, o JS PARA de mexer nele.
                // Assim o renderFishSVG pode controlar a rotação do anzol sem conflito.
                if (fishInnerEl && !fish.caught) {

                    // 1. Flutuação
                    const offset = fish.id * 100;
                    const floatY = Math.sin((time + offset) * 0.003) * 5;

                    // 2. LÓGICA DE VIRADA 3D SUAVE
                    // Peixe nativo olha para Esquerda (-1).
                    // Se vai p/ Direita (1) -> Meta é -1.
                    // Se vai p/ Esquerda (-1) -> Meta é 1.
                    const targetScale = fish.direction === 1 ? -1 : 1;

                    if (fishScalesRef.current[fish.id] === undefined) {
                        fishScalesRef.current[fish.id] = targetScale;
                    }

                    let currentScale = fishScalesRef.current[fish.id];
                    // Velocidade do giro (menor = mais suave/lento o giro 3D)
                    const turnSpeed = 0.1;

                    if (Math.abs(currentScale - targetScale) > 0.01) {
                        if (currentScale < targetScale) currentScale += turnSpeed;
                        else currentScale -= turnSpeed;
                    } else {
                        currentScale = targetScale;
                    }

                    fishScalesRef.current[fish.id] = currentScale;

                    // Aplica Transformação (Move Y e Gira X suavemente)
                    fishInnerEl.style.transform = `translateY(${floatY}px) scaleX(${currentScale})`;
                }
            });
            animationFrameId = requestAnimationFrame(animateGameLoop);
        };
        animationFrameId = requestAnimationFrame(animateGameLoop);
        return () => cancelAnimationFrame(animationFrameId);
    }, [fishes]); // <--- IMPORTANTE: reconhecer novos peixes

    const [catHappy, setCatHappy] = useState(false);
    const [catSad, setCatSad] = useState(false);
    const [catBlink, setCatBlink] = useState(false);
    const [catEarLeft, setCatEarLeft] = useState(false);
    const [catEarRight, setCatEarRight] = useState(false);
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
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = `
        /* 1. CONTAINER PRINCIPAL */
        .game-container {
            position: relative;
            width: 100vw;
            height: 100vh;
            overflow: hidden;
            background-color: #007ab3; /* Azul de segurança (caso o céu falhe) */
        }

        /* 2. CÉU (É O FUNDO TOTAL) */
        .sky-area {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 36%; /* Ocupa 100% da tela atrás do mar */
            background: linear-gradient(to bottom, rgb(2, 83, 235) 0%, rgb(48, 128, 248) 20%, rgb(58, 165, 252) 35%, rgb(101, 185, 253) 50%, rgb(95, 195, 253) 60%, rgb(154, 188, 250) 75%, rgb(253, 219, 156) 95%, rgb(255, 251, 210) 100%);
            z-index: 0; /* Fica no fundo */
        }
     
        /* 3. MAR (FLUTUA POR CIMA DO CÉU) */
        .sea-background {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 70%; /* Ajuste aqui a altura da linha d'água (70% é padrão) */
            background: transparent; /* FUNDAMENTAL: Transparente para a onda recortar o céu */
            z-index: 5; /* Fica na frente do céu */
        }

        /* AJUSTE DO BALAO */
        .hud { position: absolute; top: 2rem; right: 3rem; display: flex; gap: 2rem; font-size: 1.5rem; font-weight: bold; color: white; z-index: 100; pointer-events: none; text-shadow: 2px 2px 0px rgba(0,0,0,0.3); }
       /* Balao */
.thought-bubble { 
    background: ${BUBBLE_COLOR}; 
    padding: 0.5rem 2rem; /* Espaço interno ajustado */
    border-radius: 100px;  /* Borda mais arredondada para parecer balão */
    border: 2px solid #7070707e; 
    position: relative; 
    min-width: 60px;      /* Tamanho mínimo para não sumir */
    width: max-content;   /* O balão cresce conforme o conteúdo! */
    max-width: 250px;     /* Limite máximo para não estourar a tela */
    text-align: center; 
    box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.29); 
    display: flex;        /* Flex para centralizar itens */
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
        /* CONECTOR DAS BOLINHAS (Inclinação) */
.thought-dots-connector { 
    position: absolute; 
    bottom: -3rem;   /* Distância do balão */
    left: 100%;       /* Centralização no balão */
    
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    gap: 0.5rem; 

    /* --- AQUI VOCÊ CONTROLA A INCLINAÇÃO DOS 3 PONTOS DO BALAO --- */
    transform: rotate(-55deg);  /* Ângulo: Negativo = Esquerda, Positivo = Direita */
    transform-origin: top center; /* Garante que gire a partir da base do balão */
}
        .dot { 
    background: #ffffff3b; /* <- O quadradinho vai aparecer aqui agora */
    border: 2px solid #0000003f; 
    border-radius: 50%; 
}
        .dot1 { width: 12px; height: 12px; } .dot2 { width: 8px; height: 8px; } .dot3 { width: 5px; height: 5px; }
        /* ADICIONEI 'justify-content: center' PARA CENTRALIZAR */
        .word-slots { display: flex; gap: 5px; font-size: 1.2rem; font-weight: bold; margin-top: 5px; justify-content: center; }
        .slot { border-bottom: 2px solid #ccc; min-width: 15px; display: inline-block; }
        .slot.filled { color: #333; border-bottom-color: #333; }
        .boat-container { width: 18rem; height: auto; position: absolute; top: -120px; right: 10%; pointer-events: auto !important; z-index: 60; }
        .fish-zone { position: absolute; top: 50px; left: 0; width: 100%; height: calc(100% - 50px); overflow: hidden; z-index: 20; }
        .fish-btn { position: absolute; width: 7rem; height: 3.5rem; pointer-events: auto !important; z-index: 600; cursor: pointer; }
        .fish-svg { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 0.3rem 0.2rem rgba(0, 0, 0, 0.15)); }

        /* ANIMAÇÕES */
        /* ANIMAÇÕES DO SISTEMA SOLAR (MANDALA) */
        /* Rotação Horária (Lenta - Raios Grandes) */
        @keyframes spinCW {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        /* Rotação Anti-Horária (Lenta - Raios Pequenos) */
        @keyframes spinCCW {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
        }

        /* Pulso Radiacao Solar(Estica e Encolhe as pontas) */
        @keyframes rayBreathe {
            0%, 200% { transform: scale(2); }
            100% { transform: scale(2.15); }
        }

        /* Brilho Neon Externo (Pulsante) */
        @keyframes sunGlow {
            0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 136, 0, 0.86)); }
            50% { filter: drop-shadow(0 0 15px rgba(251, 255, 0, 0.82)); }
        }
 
        @keyframes waveScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        @keyframes sunNeonGlow { 0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8)); } 50% { filter: drop-shadow(0 0 20px rgba(255, 255, 0, 1)); } }
        @keyframes moveCloud { from { transform: translateX(110vw); } to { transform: translateX(-150%); } }
       
       /* FÍSICA DA VARA (45° a 90° e Retorno) */
        /* Estado Padrão (Idle): Vara levantada (~45 graus visuais) */
        #fishing-rod {
            transform-origin: 220px 215px; /* Pivô na mão do gato */
            transform: rotate(0deg); /* Posição inicial (para cima/trás) */
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* Movimento elástico suave */
        }

        /* Estado Lançando/Esperando: Vara abaixa (vai para ~10 graus SVG, que visualmente é o "90" que você quer) */
        .boat-container.casting #fishing-rod,
        .boat-container.waiting #fishing-rod,
        .boat-container.tension #fishing-rod,
        .boat-container.reeling #fishing-rod {
            transform: rotate(-60deg); /* Posição final (apontando para água) */
        }
        
                   /* 2. Física da Minhoca (Pendurada) */
        .worm-dangle { 
            animation: wormDangle 1.5s ease-in-out infinite alternate; 
            transform-origin: 15px 0px; /* Pivô no topo da cabeça da minhoca */
        }
        
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        @keyframes tailWag { 0% { transform: rotate(15deg); } 100% { transform: rotate(-15deg); } }
        @keyframes finWaveSlow { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(15deg); } }
        @keyframes dorsalFinWave { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(5deg); } }
        /* ================================================================== */
        /* [NOVO] ANIMAÇÃO DOS LÁBIOS (SEPARADOS) */
        /* ================================================================== */

        /* Lábio Superior: Move para cima para abrir */
@keyframes upperLipMove {
    /* Estado Fechado: Leve curva para cima */
    0%, 90%, 100% { d: path("M 0,0 Q 2, 1.5 10,0"); }
    /* Estado Aberto: Curva mais acentuada para cima, afastando do centro */
    45%, 55% { d: path("M 0,-0.5 Q 5, 5 10,-0.5"); }
}

/* Lábio Inferior: Move para baixo para abrir */
@keyframes lowerLipMove {
   /* Estado Fechado: Já começa com uma curvinha leve (formato de U suave) */
    0%, 90%, 100% { d: path("M 0,0 Q 0,8 10,0"); }
    
    /* Estado Aberto: Aumenta a barriga para baixo (Meia Lua bem definida) */
    /* O '8' é a profundidade. Se quiser mais fundo, ponha 10 ou 12 */
    45%, 55% { d: path("M 0,0 Q 2,0 10,0"); }
}
        @keyframes floatY { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes catTailWag { 0% { transform: rotate(0deg); } 100% { transform: rotate(5deg); } }
       
     /* ================================================================== */
    /* [ATUALIZADO] BALANÇO DO CORPO (10 ESTÁGIOS - FÍSICA DA ÁGUA)       */
    /* ================================================================== */
    @keyframes swimBodyRock {
        /* ESTÁGIO 1: Extremo Esquerdo (Ponto de parada/inversão) */
        0% { transform: rotateY(-35deg); }

        /* ESTÁGIO 2: Vencendo a inércia (Começa muito devagar) */
        10% { transform: rotateY(-33deg); }

        /* ESTÁGIO 3: Ganha tração na água */
        20% { transform: rotateY(-30deg); }

        /* ESTÁGIO 4: Acelera forte em direção ao centro */
        30% { transform: rotateY(-25deg); }

        /* ESTÁGIO 5: Velocidade máxima (Entrando na zona central) */
        40% { transform: rotateY(-16deg); }

        /* ESTÁGIO 6: Cruzou o centro (Mantém o embalo) */
        50% { transform: rotateY(0deg); }

        /* ESTÁGIO 7: Começa a sentir a resistência do outro lado */
        60% { transform: rotateY(16deg); }

        /* ESTÁGIO 8: Desacelera (A água segura o movimento) */
        70% { transform: rotateY(25deg); }

        /* ESTÁGIO 9: Quase parando (Suavidade final) */
        80% { transform: rotateY(30deg); }

        /* ESTÁGIO 10: Chegada suave no extremo (Prepara para voltar) */
        90% { transform: rotateY(33deg); }

        /* ESTÁGIO FINAL: Extremo Direito (Ponto de parada total) */
        100% { transform: rotateY(35deg); }
    }

        /* MODAL */
        .overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 10000; }
        .modal-card { background: white; padding: 30px; border-radius: 20px; text-align: center; border: 4px solid #0277BD; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
        .btn-primary { background: #FF9800; color: white; padding: 15px 30px; fontSize: 20px; border: none; borderRadius: 10px; cursor: pointer; marginTop: 20px; font-weight: bold; box-shadow: 0 5px 0 #E65100; }
        .btn-primary:active { transform: translateY(4px); box-shadow: 0 1px 0 #E65100; }
        `;
        document.head.appendChild(styleSheet);
        return () => document.head.removeChild(styleSheet);
    }, []);

    // --- CONFIGURAÇÃO DE TEMPO LIMITE ---
    const MAX_GAME_TIME = 36000; // 10 Horas em segundos (36.000s)

    // ==================================================================================
    // [BLOCO LÓGICO V12] - IA DOS PEIXES E FÍSICA DA PESCA
    // ==================================================================================

    // --- LÓGICA DE MOVIMENTO (GARANTIA DE DIREÇÃO) ---
    const planNextMove = (currentLeft, currentTop) => {
        // 1. INTENÇÃO
        let dir = Math.random() > 0.5 ? 1 : -1;
        if (currentLeft < 10) dir = 1;
        else if (currentLeft > 90) dir = -1;

        // 2. MOVIMENTO X (HORIZONTAL)
        const minSwim = 10; // MÍNIMO que ele nada (15% da tela). Aumente se quiser nados mais longos.
        const maxSwim = 60; // MÁXIMO que ele nada (55% da tela). Diminua se quiser nados mais curtos.
        const dist = minSwim + Math.random() * (maxSwim - minSwim);
        let nextLeft = currentLeft + (dist * dir);

        // 3. TRAVAS DE PAREDE (Limites Laterais)
        // ESQUERDA: Se tentar ir além de 0% (borda esquerda), força ele a ficar em 5%.
        if (nextLeft < 0) nextLeft = 0;

        // DIREITA: Se tentar passar de 90%, fixa ele em 95%.
        // (Dica: Geralmente aqui usamos > 95 para devolver para 90, para ele não "entrar" na parede).
        if (nextLeft > 90) nextLeft = 92;

        // 4. MOVIMENTO Y (VERTICAL)
        // Quanto ele pode variar para cima ou para baixo num único movimento.
        const maxVert = 39; // 30% de variação. Se diminuir (ex: 10), ele nada mais "reto".
        const moveY = (Math.random() * maxVert * 2) - maxVert;
        let nextTop = currentTop + moveY;

        // TRAVAS VERTICAIS (Onde você ajusta Teto e Chão)
        // CIMA: Limite da Superfície. Aumente o 5 para 20 ou 30 se quiser que ele fique longe das ondas.
        if (nextTop < 3) nextTop = 0;

        // BAIXO: Limite do Fundo. Diminua o 90 para 80 ou 70 se quiser que ele fique longe da areia.
        if (nextTop > 80) nextTop = 83;

        // 5. CÁLCULO FINAL DA DIREÇÃO (A CORREÇÃO)
        // Recalcula direção baseada no destino final real.
        // Se destino > origem = Direita (1).
        // Se destino < origem = Esquerda (-1).
        const finalDirection = nextLeft > currentLeft ? 1 : -1;

        const dx = nextLeft - currentLeft;
        const dy = nextTop - currentTop;
        const totalDist = Math.hypot(dx, dy);
        const duration = Math.max((totalDist * 12) / SWIM_SPEED, 4);

        return { left: nextLeft, top: nextTop, duration, direction: finalDirection };
    };

    // --- GERENCIADOR DE SEQUÊNCIA (PARAR -> VIRAR -> NADAR) ---
    const handleFishTransitionEnd = (fishId) => {
        setFishes(currentFishes => {
            return currentFishes.map(fish => {
                if (fish.id !== fishId) return fish;
                if (fish.caught) return fish;

                // 1. Planeja o próximo ponto
                const currentL = parseFloat(fish.left);
                const currentT = parseFloat(fish.top);
                const move = planNextMove(currentL, currentT);

                // Se estiver assustado, move imediatamente (sem pausa)
                if (fish.scared) {
                    setTimeout(() => executeMove(fishId, move), 50);
                    return { ...fish, scared: false, shake: false, direction: move.direction };
                }

                // 2. PAUSA E VIRADA (O Segredo anti-moonwalk)
                // Retornamos o estado com a NOVA direção, mas a MESMA posição.
                // Isso faz o peixe virar parado no lugar.

                setTimeout(() => {
                    executeMove(fishId, move);
                }, 500 + Math.random() * 500); // 0.5s a 1s de pausa

                return { ...fish, direction: move.direction };
            });
        });
    };

    // Função que aplica o movimento no estado (NÃO MEXER)
    const executeMove = (fishId, move) => {
        setFishes(prev => prev.map(f => {
            if (f.id !== fishId || f.caught || f.scared) return f;
            return { ...f, left: `${move.left}%`, top: `${move.top}%`, transitionTime: `${move.duration}s` };
        }));
    };

    // --- TIMER E GAME OVER ---
    useEffect(() => {
        let interval = null;
        if (isActive && gameState === 'playing') {
            interval = setInterval(() => {
                setSeconds(s => {
                    // Se atingir 10 horas, Fim de Jogo
                    if (s >= MAX_GAME_TIME) {
                        setIsActive(false);
                        setGameState('game_over');
                        return s;
                    }
                    return s + 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isActive, gameState]);

    // --- CARREGAMENTO DE NÍVEL (CORRIGIDO: PEIXES NASCEM CERTOS) ---
    const loadLevel = (index, mode) => {
        const list = mode === 'MATH' ? LEVELS_MATH : LEVELS_PORTUGUESE;

        if (index >= list.length) {
            setGameState('game_over');
            setIsActive(false);
            return;
        }

        const levelData = list[index];
        setCurrentWord(levelData.word);
        setCurrentEmoji(levelData.emoji);
        setCurrentHint(levelData.hint || "Pesque na ordem correta!");
        setShowHintText(false);
        setCurrentIndex(0);

        const targetChars = levelData.word.split('');
        const distractorsPool = mode === 'MATH'
            ? ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
            : ['X', 'Z', 'M', 'R', 'S', 'J', 'B', 'P', 'L', 'V'];

        const mix = [...targetChars, ...distractorsPool.slice(0, 6)].sort(() => Math.random() - 0.5);

        const initialFishes = mix.map((char, i) => {
            // 1. Sorteia posição inicial
            const startLeft = Math.random() * 80 + 10;
            const startTop = Math.random() * 80 + 10;

            // 2. Calcula JÁ o primeiro movimento
            // Precisamos saber para onde ele vai AGORA para definir a direção inicial.
            const firstMove = planNextMove(startLeft, startTop);

            return {
                id: i,
                char: char,
                caught: false,
                shake: false,
                scared: false,
                left: `${startLeft}%`,
                top: `${startTop}%`,
                // A direção inicial TEM QUE SER a direção do movimento futuro
                direction: firstMove.direction,
                transitionTime: '0s',
                // Guardamos o movimento para executar logo após o render
                pendingMove: firstMove
            };
        });

        setFishes(initialFishes);

        // Dispara o movimento calculado com um pequeno delay para o React renderizar
        setTimeout(() => {
            initialFishes.forEach(f => {
                executeMove(f.id, f.pendingMove);
            });
        }, 100);
    };

    // --- CONTROLES DO MENU ---
    const selectMode = (mode) => {
        setGameMode(mode);
        setLevelIndex(0);
        loadLevel(0, mode);
        setGameState('playing');
        setIsActive(true); // INICIA O TEMPO
    };

    const togglePause = () => {
        if (gameState === 'playing') {
            setGameState('menu'); // Abre o menu
            setIsActive(false);   // PAUSA O TEMPO
            setShowHintText(false);
        } else if (gameState === 'menu' && gameMode) {
            setGameState('playing'); // Volta pro jogo
            setIsActive(true);    // DESPAUSA
        }
    };

    const nextLevel = () => {
        const list = getCurrentLevelList();
        if (levelIndex + 1 < list.length) {
            setLevelIndex(prev => prev + 1);
            loadLevel(levelIndex + 1, gameMode);
            setGameState('playing');
            setIsActive(true);
        } else {
            setGameState('game_over');
            setIsActive(false);
        }
    };

    // Função de reset total (sair para o menu principal)
    const resetToMainMenu = () => {
        setScore(0);
        setSeconds(0);
        setGameMode(null);
        setGameState('menu');
        setIsActive(false);
    };

    // --- MECÂNICA DE PESCA V28 (COM AJUSTE MANUAL DE POSIÇÃO X/Y) ---
    const handleWaterClick = (e) => {
        if (gameState !== 'playing' || rodState !== 'idle') return;

        setCaughtFishChar(null);
        const containerRect = containerRef.current.getBoundingClientRect();

        const clickX = e.clientX - containerRect.left;
        const clickY = e.clientY - containerRect.top;

        // [FUNÇÃO] Ajuste da emenda da linha na ponta da vara
        const getFreshRodPos = () => {
            if (rodTipRef.current && containerRef.current) {
                const tipRect = rodTipRef.current.getBoundingClientRect();
                const contRect = containerRef.current.getBoundingClientRect();

                // 1. Posição Automática (Baseada no círculo da vara)
                let finalX = tipRect.left - contRect.left + (tipRect.width / 2);
                let finalY = tipRect.top - contRect.top + (tipRect.height / 2);

                // AJUSTE HORIZONTAL (X)
                // Se a linha nasce muito para a ESQUERDA, coloque um número positivo (ex: 20).
                // Se a linha nasce muito para a DIREITA, coloque um número negativo (ex: -20).
                const ajusteX = 49;

                // AJUSTE VERTICAL (Y)
                // Se a linha nasce muito para CIMA, coloque um número positivo (ex: 20).
                // Se a linha nasce muito para BAIXO, coloque um número negativo (ex: -20).
                const ajusteY = 20;

                // Aplica o ajuste
                finalX += ajusteX;
                finalY += ajusteY;
                // ============================================================

                return { x: finalX, y: finalY };
            }
            return { x: 0, y: 0 };
        };

        // 1. Define posição inicial com o ajuste aplicado
        const startPos = getFreshRodPos();

        setRodTipPos(startPos);
        setHookPos(startPos);
        setLineControl(startPos);

        const apexX = (startPos.x + clickX) / 2;
        const apexY = Math.min(startPos.y, clickY) - 350; //altura do anzol

        setRodState('casting');
        const startTime = performance.now();

        // [FUNÇÃO AUXILIAR] 
        const calculateTangentRotation = (hookX, hookY, controlX, controlY) => {
            const dy = hookY - controlY;
            const dx = hookX - controlX;
            const angleRad = Math.atan2(dy, dx);

            // 1. MANTENHA 180 
            const grausMatematicos = angleRad * 180 / Math.PI;

            // 2.AJUSTE DO "ANGULO DO ANZOL" (60 graus)
            // Se você quer ele mais inclinado para baixo, aumente ou diminua este número.
            // O padrão para ficar em pé é -90.
            // Para ficar inclinado como caindo (60 graus), tente -30 ou -120.

            return grausMatematicos - 130; // <--- angulo do anzol
        };

        // 1. RECOLHIMENTO DO ANZOL (Última etapa - Compasso)
        const startReeling = () => {
            setRodState('reeling');
            const reelStartTime = performance.now();

            const freshRod = getFreshRodPos();

            // CÁLCULO POLAR (Para o movimento circular/compasso)
            const dx = clickX - freshRod.x;
            const dy = clickY - freshRod.y;
            const startRadius = Math.sqrt(dx * dx + dy * dy);
            const startAngle = Math.atan2(dy, dx);
            const targetAngle = Math.PI / 2; // 90 graus (Vertical para baixo)

            const maxBend = 150; // BARRIGA DA LINHA AO SER PUXADA
            const bendDuration = 3000; // TEMPO QUE A LINHA LEVA PARA ESTICAR AO SER PUXADA

            const reelFrame = (time) => {
                const rodNow = getFreshRodPos();
                setRodTipPos(rodNow);

                const elapsed = time - reelStartTime;
                const progress = Math.min(elapsed / 2500, 1); // tempo que o peixe é puxado

                // 1. MOVIMENTO CIRCULAR (COMPASSO)
                const currentRadius = startRadius * (1 - progress);
                const currentAngle = startAngle + (targetAngle - startAngle) * progress;

                const currentX = rodNow.x + Math.cos(currentAngle) * currentRadius;
                const currentY = rodNow.y + Math.sin(currentAngle) * currentRadius;

                setHookPos({ x: currentX, y: currentY });

                // 2. BARRIGA DA LINHA (Diminui gradualmente)
                const bendProgress = Math.min(elapsed / bendDuration, 1);
                const currentBend = maxBend * (1 - bendProgress);

                const controlX = (rodNow.x + currentX) / 2;
                const controlY = (rodNow.y + currentY) / 2 + currentBend;

                setLineControl({ x: controlX, y: controlY });

                // --- INICIO DA CORREÇÃO ---
                // Não usamos mais 'calculateTangentRotation' aqui porque ela falha perto da vara.
                // Usamos o 'currentAngle' que já calculamos lá em cima no compasso.

                // 1. Pega o ângulo do movimento (Radianos -> Graus)
                let rotationDeg = currentAngle * 180 / Math.PI;

                // 2. Ajusta para ficar vertical (-90 é o padrão para o anzol ficar em pé)
                setCurrentRotation(rotationDeg - 30);
                                if (progress < 1) {
                    requestAnimationFrame(reelFrame);
                } else {
                    setRodState('idle');
                    setCaughtFishChar(null);
                    setCurrentRotation(0);
                }
            };
            requestAnimationFrame(reelFrame);
        };

        // 2. TENSÃO (Penúltima etapa - Sobe da barriga)
        const animateTension = () => {
            setRodState('tension');
            const tensionStartTime = performance.now();

            // === CONTROLE DE VELOCIDADE DA SUBIDA DO ANZOL ===
            const SUBIDA_DURATION = 1000; // TEMPO QUE A BARRIGA DA LINHA LEVA PARA ESTICAR

            const tensionFrame = (time) => {
                const freshRod = getFreshRodPos();
                setRodTipPos(freshRod);

                const elapsed = time - tensionStartTime;
                const progress = Math.min(elapsed / SUBIDA_DURATION, 1);

                setHookPos({ x: clickX, y: clickY });

                const midX = (freshRod.x + clickX) / 2;
                const midY = (freshRod.y + clickY) / 2;

                // FORÇA O INÍCIO LÁ EMBAIXO NA BARRIGA (200px)

                const startY = midY + 200;
                const targetY = midY + 90;

                // Faz a transição suave entre onde estava (startY) e onde vai (targetY)
                const currentControlY = startY + (targetY - startY) * progress;

                setLineControl({ x: midX, y: currentControlY });

                const tangentRot = calculateTangentRotation(clickX, clickY, midX, currentControlY);
                setCurrentRotation(tangentRot - 0);

                if (progress < 1) {
                    requestAnimationFrame(tensionFrame);
                } else {
                    startReeling(); // Chama a função acima
                }
            };
            requestAnimationFrame(tensionFrame);
        };

        // 3. POUSO (Segunda etapa - Faz a barriga)
        const animateSettle = () => {
            setRodState('waiting');
            const settleStartTime = performance.now();

            const phase1Dur = 0;
            const phase2Dur = 500;
            const totalDur = phase1Dur + phase2Dur;

            const rodNow = getFreshRodPos();

            const startControlX = lineControl.x;
            const startControlY = lineControl.y;

            const straightControlX = (rodNow.x + clickX) / 2;
            const straightControlY = (rodNow.y + clickY) / 2;

            // Define a barriga final (200px)
            const sagY = 200;
            const sagControlY = straightControlY + sagY;

            const settleFrame = (time) => {
                const freshRod = getFreshRodPos();
                setRodTipPos(freshRod);

                const elapsed = time - settleStartTime;

                setHookPos({ x: clickX, y: clickY });

                let currentControlX, currentControlY;

                if (elapsed < phase1Dur) {
                    const p = elapsed / phase1Dur;
                    const ease = p * p;
                    currentControlX = startControlX + (straightControlX - startControlX) * ease;
                    currentControlY = startControlY + (straightControlY - startControlY) * ease;
                } else {
                    const p = Math.min((elapsed - phase1Dur) / phase2Dur, 1);
                    const ease = 1 - Math.pow(1 - p, 2);
                    currentControlX = straightControlX;
                    currentControlY = straightControlY + (sagControlY - straightControlY) * ease;
                }

                setLineControl({ x: currentControlX, y: currentControlY });

                const tangentRot = calculateTangentRotation(clickX, clickY, currentControlX, currentControlY);
                setCurrentRotation(tangentRot - 0);

                if (elapsed < totalDur) {
                    requestAnimationFrame(settleFrame);
                } else {
                    // Loop de espera
                    const waitStart = performance.now();
                    const watchLoop = (now) => {
                        const pegou = checkCollision(clickX, clickY);
                        if (pegou) { animateTension(); return; } // Chama a função acima

                        setHookPos({ x: clickX, y: clickY });

                        const float = Math.sin(now / 500) * 10;
                        const rx = (getFreshRodPos().x + clickX) / 2;

                        setLineControl({ x: rx, y: sagControlY + float });

                        const tRot = calculateTangentRotation(clickX, clickY, rx, sagControlY + float);
                        setCurrentRotation(tRot);

                        if (now - waitStart < WAIT_TIME) {
                            requestAnimationFrame(watchLoop);
                        } else {
                            if (navigator.vibrate) navigator.vibrate(50);
                            animateTension(); // Chama a função acima
                        }
                    };
                    requestAnimationFrame(watchLoop);
                }
            };
            requestAnimationFrame(settleFrame);
        };

        // 4. ARREMESSO (Primeira etapa - Inicia tudo)
        const animateCast = (time) => {
            const freshRod = getFreshRodPos();
            setRodTipPos(freshRod);

            const elapsed = time - startTime;
            const duration = 3000;
            const progress = Math.min(elapsed / duration, 1);

            const t = progress;
            const invT = 1 - t;

            const currentX = (invT * invT * startPos.x) + (2 * invT * t * apexX) + (t * t * clickX);
            const currentY = (invT * invT * startPos.y) + (2 * invT * t * apexY) + (t * t * clickY);

            setHookPos({ x: currentX, y: currentY });

            const maxArc = -350;
            const gravitySag = Math.sin(progress * Math.PI) * 150;
            const currentBend = (maxArc * Math.sin(progress * Math.PI)) + gravitySag;

            const controlX = (freshRod.x + currentX) / 2;
            const controlY = ((freshRod.y + currentY) / 2) + currentBend;

            setLineControl({ x: controlX, y: controlY });

            const tangentRot = calculateTangentRotation(currentX, currentY, controlX, controlY);
            setCurrentRotation(tangentRot - 0);

            if (progress < 1) {
                requestAnimationFrame(animateCast);
            } else {
                animateSettle(); // Chama a função acima
            }
        };
        requestAnimationFrame(animateCast);
    };

    // --- AREA QUE O PEIXE PEGA O ANZOL  ---
    const checkCollision = (hookX, hookY) => {
        let hitFish = null;
        // [AJUSTE] Raio de acerto (Facilidade de pegar o peixe)
        const HIT_RADIUS = 30;
        // [AJUSTE] Ajuste para o anzol pegar na boca do peixe
        const MOUTH_OFFSET_X = 20;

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
                    return true; // Avisa que pegou!
                }
            }
        }
        // Se chegou aqui, não pegou nada
        return false; // Avisa que não pegou nada
    };

    // --- PROCESSAR ACERTO/ERRO ---
    const processCatch = (fish) => {
        const fishDirection = fish.direction;

        // 1. PEIXE CORRETO
        if (fish.char === currentWord[currentIndex]) {
            setScore(prev => prev + 10); // Ganha 10 moedas
            setCatHappy(true); setTimeout(() => setCatHappy(false), 2500);

            // Salva o peixe capturado para mostrar na linha
            setCaughtFishChar({ char: fish.char, direction: fishDirection });
            setFishes(prev => prev.map(f => f.id === fish.id ? { ...f, caught: true } : f));

            const next = currentIndex + 1;
            setCurrentIndex(next);

            if (next >= currentWord.length) {
                setIsActive(false);
                setTimeout(() => setGameState('level_complete'), 1500);
            }
            if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

        } else {
            // 2. PEIXE ERRADO
            setScore(prev => Math.max(0, prev - 1)); // Perde 1 moeda (mínimo 0)
            setCatSad(true); setTimeout(() => setCatSad(false), 2500);
            if (navigator.vibrate) navigator.vibrate([300]);

            // Peixe foge Correndo

            setFishes(prev => prev.map(f => {
                if (f.id === fish.id) {
                    const currentL = parseFloat(f.left); const currentT = parseFloat(f.top);
                    // Foge para longe
                    const escapeL = Math.max(5, Math.min(95, currentL + (Math.random() > 0.5 ? 30 : -30)));
                    const escapeT = Math.max(10, Math.min(90, currentT + (Math.random() > 0.5 ? 20 : -20)));
                    const escDir = escapeL > currentL ? 1 : -1;
                    return { ...f, shake: true, scared: true, left: `${escapeL}%`, top: `${escapeT}%`, direction: escDir, transitionTime: '0.4s' };
                }
                return f;
            }));
        }
    };

    // --- RENDERIZADORES SVG (GATO) ---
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

    // --- RENDERIZADOR DO PEIXE (LETRA GRUDADA E LEGÍVEL) ---
    const renderFishSVG = (fish) => {
        const mouthSpeed = 2 + Math.random() * 3;
        const eyeScale = (fish.scared || fish.caught) ? 1.2 : 1;
        const irisCX = (fish.scared || fish.caught) ? 25 : 23;
        const gradId = `fishBodyGrad-${fish.id}`;

        const swimSpeed = (fish.caught || fish.scared) ? '0.2s' : '5s';
        const bodyRockDelay = `-${Math.random() * 5}s`;

        const animationStyle = fish.caught
            ? `swimBodyRock 0.2s ease-in-out infinite alternate` // Batendo rápido no anzol
            : `swimBodyRock ${swimSpeed} ease-in-out infinite alternate ${bodyRockDelay}`;

        // LÓGICA DE GIRO QUANDO FISGADO (Restaurada como você queria)
        // Se pego, aplica a rotação vertical. Se nadando, aplica 'none' (o JS cuida do nado).
        const transformStyle = fish.caught
            ? `rotate(${fish.direction === 1 ? -90 : 90}deg) translate(0, 0)`
            : 'none';

        // LÓGICA DA LETRA (Contra-Espelhamento)
        // Se o peixe está indo para a direita (1), o JS vai aplicar scaleX(-1) no corpo.
        // A letra precisa receber scaleX(-1) também para "desvirar" e ficar legível.
        const textScale = fish.direction === 1 ? -1 : 1;
        const textRotation = fish.caught ? (fish.direction === 1 ? 90 : -90) : 0;
        const transformOriginStyle = '65px 35px';

        return (
            <svg viewBox="0 0 130 70" className="fish-svg" style={{ overflow: 'visible' }}>
                <defs>
                    <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#faca2d" />
                        <stop offset="50%" stopColor="#FF9800" />
                        <stop offset="100%" stopColor="#BF360C" />
                    </linearGradient>
                </defs>

                {/* GRUPO PRINCIPAL (Corpo + Letra juntos) */}
                <g style={{
                    animation: animationStyle,
                    transform: transformStyle,
                    transformOrigin: transformOriginStyle,
                    transition: 'transform 0.5s' // Suavidade para quando for fisgado
                }}>
                    {/* RABO */}
                    <g transform="translate(90, 35) scale(1.1, 0.7)">
                        <path d="M0,0 L35,-25 L25,0 L35,25 Z" fill="#F57C00" stroke="#f56010" strokeWidth="2" style={{ transformOrigin: '0 0', animation: 'tailWag 0.8s infinite alternate ease-in-out' }} />
                    </g>
                    {/* BARBATANAS */}
                    <path d="M 45,15 Q 55,-8 80,18 L 70,22 Z" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'dorsalFinWave 3s infinite ease-in-out', transformOrigin: 'bottom' }} />
                    <path d="M 50,56 Q 58,70 78,56 L 68,52 Z" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'finWaveSlow 3s infinite ease-in-out', transformOrigin: 'top' }} />

                    {/* CORPO */}
                    <path d="M15,35 L30,20 Q60,5 100,35 Q60,65 30,50 Z" fill={`url(#${gradId})`} stroke="#e68e29" strokeWidth="2" />
                    <path d="M38,36 Q48,26 58,36" fill="#FFCC80" stroke="#E65100" strokeWidth="1" style={{ animation: 'finWaveSlow 3s infinite ease-in-out', transformOrigin: '38px 36px' }} />

                    {/* OLHO */}
                    <g style={{ transform: `scale(${eyeScale})`, transformOrigin: '25px 30px', transition: 'transform 0.2s' }}>
                        <circle cx="25" cy="30" r="5" fill="white" stroke="#333" />
                        <circle cx={irisCX} cy="30" r="2" fill="black" />
                    </g>

                    {/* BOCA */}
                    <g transform="translate(24, 44) rotate(-10)">
                        <path fill="none" stroke="#e62300" strokeWidth="2" strokeLinecap="round" style={{ animation: `upperLipMove ${mouthSpeed}s infinite` }} d="M 0,0 Q 5,-1.5 10,0" />
                        <path fill="none" stroke="#e62300" strokeWidth="2" strokeLinecap="round" style={{ animation: `lowerLipMove ${mouthSpeed}s infinite` }} d="M 0,0 Q 5,-1.5 10,0" />
                    </g>

                    {/* LETRA (Com correção de espelhamento) */}
                    <text x="70" y="42" textAnchor="middle" fill="#333" fontSize="20" fontWeight="bold" fontFamily="Verdana"
                        style={{
                            transformBox: 'fill-box',
                            transformOrigin: 'center',
                            // AQUI: Se o corpo virou, a letra vira também para anular e ficar legível
                            transform: `scaleX(${textScale})`
                        }}>
                        {fish.char}
                    </text>
                </g>
            </svg>
        );
    };

    return (
        <div className="game-container" ref={containerRef} onClick={handleWaterClick}>

            {/* --- 1. CÉU E NUVENS (RESTAURADOS) --- */}
            <div className="sky-area">

                {/* SOL MANDALA */}
                <div className="sun-container" style={{ position: 'absolute', top: '15%', left: '10%', transform: 'translateX(-50%)', zIndex: 1, animation: 'sunGlow 4s ease-in-out infinite alternate' }}>
                    <svg viewBox="0 0 400 400" style={{ width: '6rem', height: '6rem', overflow: 'visible' }}>
                        <defs>
                            <radialGradient id="corePulseGrad" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#fdff83" />
                                <stop offset="40%" stopColor={SUN_THEME.coreBase}><animate attributeName="stop-color" values={`${SUN_THEME.coreBase}; ${SUN_THEME.coreBright}; ${SUN_THEME.coreBase}`} dur="4s" repeatCount="indefinite" /></stop>
                                <stop offset="100%" stopColor={SUN_THEME.innerBase}><animate attributeName="stop-color" values={`${SUN_THEME.innerBase}; ${SUN_THEME.innerBright}; ${SUN_THEME.innerBase}`} dur="4s" repeatCount="indefinite" /></stop>
                            </radialGradient>
                            <linearGradient id="rayPulseGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={SUN_THEME.rayBase}><animate attributeName="stop-color" values={`${SUN_THEME.rayBase}; ${SUN_THEME.innerBase}; ${SUN_THEME.rayBase}`} dur="4s" repeatCount="indefinite" /></stop>
                                <stop offset="50%" stopColor={SUN_THEME.rayMid}><animate attributeName="stop-color" values={`${SUN_THEME.rayMid}; ${SUN_THEME.rayTip}; ${SUN_THEME.rayMid}`} dur="4s" repeatCount="indefinite" /></stop>
                                <stop offset="100%" stopColor={SUN_THEME.rayTip} stopOpacity="0" />
                            </linearGradient>
                            <radialGradient id="cloudMistWhite" cx="50%" cy="50%" r="50%" fx="50%" fy="50%"><stop offset="10%" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.3" /><stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" /></radialGradient>
                            <radialGradient id="cloudMistGrey" cx="50%" cy="50%" r="50%" fx="50%" fy="50%"><stop offset="10%" stopColor="#CFD8DC" stopOpacity="0.95" /><stop offset="70%" stopColor="#B0BEC5" stopOpacity="0.4" /><stop offset="100%" stopColor="#B0BEC5" stopOpacity="0.0" /></radialGradient>
                        </defs>
                        <g transform="translate(100, 100)">
                            <g style={{ animation: 'spinCCW 25s linear infinite' }}><g style={{ animation: 'rayBreathe 4s ease-in-out infinite alternate-reverse' }}>{[0, 60, 120, 180, 240, 300].map((angle, i) => (<polygon key={`small-${i}`} points="-15,0 15,0 0,-70" fill="url(#rayPulseGrad)" opacity="0.8" transform={`rotate(${angle + 30})`} />))}</g></g>
                            <g style={{ animation: 'spinCW 40s linear infinite' }}><g style={{ animation: 'rayBreathe 4s ease-in-out infinite alternate' }}>{[0, 60, 120, 180, 240, 300].map((angle, i) => (<polygon key={`large-${i}`} points="-10,0 10,0 0,-80" fill="url(#rayPulseGrad)" transform={`rotate(${angle})`} />))}</g></g>
                            <circle cx="0" cy="0" r="60" fill="url(#corePulseGrad)" />
                        </g>
                    </svg>
                </div>

                {/* --- AS NUVENS ESTÃO DE VOLTA AQUI --- */}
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
                            <svg className="cloud-svg-base" viewBox="0 0 100 50" style={{ position: 'absolute', zIndex: 2, top: '6%', height: '5rem', width: '20rem', animation: 'moveCloud 120s linear infinite', animationDelay: '-30s' }}><BubbleCloud opacity="0.9" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '20%', height: '5rem', width: '10rem', animation: 'moveCloud 145s linear infinite', animationDelay: '-20s' }}><BubbleCloud opacity="0.8" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '35%', height: '5rem', width: '8rem', animation: 'moveCloud 165s linear infinite', animationDelay: '-15s' }}><BubbleCloud opacity="0.7" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '40%', height: '5rem', width: '6rem', animation: 'moveCloud 150s linear infinite', animationDelay: '-40s' }}><BubbleCloud opacity="0.6" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '48%', height: '5rem', width: '4rem', animation: 'moveCloud 177s linear infinite', animationDelay: '-50s' }}><BubbleCloud opacity="0.5" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '57%', height: '5rem', width: '2rem', animation: 'moveCloud 190s linear infinite', animationDelay: '-36s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '63%', height: '5rem', width: '1.5rem', animation: 'moveCloud 196s linear infinite', animationDelay: '-32s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '66%', height: '5rem', width: '1rem', animation: 'moveCloud 210s linear infinite', animationDelay: '-25s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '67%', height: '5rem', width: '1rem', animation: 'moveCloud 215s linear infinite', animationDelay: '-45s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '66%', height: '5rem', width: '1rem', animation: 'moveCloud 220s linear infinite', animationDelay: '-55s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '65%', height: '5rem', width: '1rem', animation: 'moveCloud 230s linear infinite', animationDelay: '-85s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '69%', height: '5rem', width: '1rem', animation: 'moveCloud 240s linear infinite', animationDelay: '-75s' }}><BubbleCloud opacity="0.4" /></svg>
                            <svg className="cloud-svg-base" viewBox="0 0 100 60" style={{ position: 'absolute', zIndex: 2, top: '68%', height: '5rem', width: '1rem', animation: 'moveCloud 250s linear infinite', animationDelay: '-15s' }}><BubbleCloud opacity="0.4" /></svg>
                        </>
                    );
                })()}

                <div className="horizon-mist"></div>
            </div>

            {/* --- 2. MAR E OBJETOS --- */}
            <div className="sea-background" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '70%', zIndex: 1 }}>

                {/* ONDAS */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '30%' }}>
                    <WaveSystem />
                </div>

                {/* FUNDO */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '85%', zIndex: 0, background: 'linear-gradient(to bottom, #0391d3ff 0%, #0469bbff 30%, #054099ff 70%, #001c69ff 100%)' }}></div>

                {/* PEIXES (ATUALIZADO PARA ROTAÇÃO SUAVE JS) */}
                <div className="fish-zone" style={{ position: 'absolute', top: '25%', left: 0, width: '100%', height: '75%', zIndex: 15 }}>
                    {fishes.map(fish => !fish.caught && (
                        <div key={fish.id} data-id={fish.id} onTransitionEnd={() => handleFishTransitionEnd(fish.id)}
                            className={`fish-btn ${fish.shake ? 'shake' : ''}`}
                            style={{
                                top: fish.top,
                                left: fish.left,
                                // REACT CONTROLA APENAS O MOVIMENTO (TOP/LEFT)
                                transition: fish.isResetting ? 'none' : `top ${fish.transitionTime} ease-in-out, left ${fish.transitionTime} ease-in-out`,
                                position: 'absolute'
                                // REMOVIDO: transform scaleX (O JS cuida disso agora)
                            }}>

                            {/* DIV INTERNA: O JS VAI GIRAR ISTO AQUI */}
                            <div style={{ width: '100%', height: '100%' }}>
                                {renderFishSVG(fish)}
                            </div>
                        </div>
                    ))}
                </div>

                {/* BARCO (COM FÍSICA JS) */}
                <div ref={boatRef} className={`boat-container ${rodState !== 'idle' ? 'casting' : ''}`}
                    style={{
                        position: 'absolute',
                        top: '-10.5rem',
                        right: '7%',
                        zIndex: 11,
                        width: '18rem',
                        height: 'auto'
                    }}>

                    <div className="thought-container-side" style={{ position: 'absolute', top: '-2rem', left: '-7rem', zIndex: 25 }}>
                        <div className="thought-bubble">
                            <div style={{ fontSize: '3rem' }}>{currentEmoji}</div>
                            <div className="word-slots">{currentWord.split('').map((c, i) => <span key={i} className={`slot ${i < currentIndex ? 'filled' : ''}`}>{i < currentIndex ? c : '_'}</span>)}</div>
                        </div>
                        <div className="thought-dots-connector"><span className="dot dot1"></span><span className="dot dot2"></span><span className="dot dot3"></span></div>
                    </div>

                    <svg width="300" height="300" viewBox="0 0 400 400" className="boat-svg">
                        <path d="M80 230 L320 230 L280 290 H120 L80 230Z" fill="#824D28" stroke="#5D361B" strokeWidth="4" />
                        <rect x="195" y="100" width="10" height="130" fill="#5D361B" />
                        <path d="M185 110 L100 215 H185 V110Z" fill="#EB5757" stroke="#C0392B" strokeWidth="3" />
                        <path d="M210 120 L270 215 H210 V120Z" fill="#F2C94C" stroke="#D4AC0D" strokeWidth="3" />
                        <path d="M205 80 L230 90 L205 100 V80Z" fill="#27AE60" />
                        {renderCat()}

                        <g id="fishing-rod">
                            <line x1="220" y1="215" x2="320" y2="100" stroke="#4E342E" strokeWidth="5" strokeLinecap="round" />
                            <ellipse cx="235" cy="215" rx="8" ry="6" fill="#333" transform="rotate(-40 220 215)" />
                            {/* Círculo invisível da ponta da vara */}
                            <circle ref={rodTipRef} cx="309" cy="33" r="1" fill="transparent" />
                        </g>

                        {rodState === 'idle' && (<g transform="translate(320, 100) scale(0.6)"><path d="M0,0 L0,25 Q0,40 15,40 L18,32" stroke="#333" strokeWidth="3" fill="none" /><path d="M12,35 Q18,30 22,35 Q26,40 30,35" stroke="#FF5722" strokeWidth="5" fill="none" strokeLinecap="round" className="worm-wiggle" /></g>)}
                    </svg>
                </div>
            </div>

            {/* --- 3. HUD Relogio --- */}
            <div className="hud">
                <div>🪙 {score}</div>

                {/* RELÓGIO CLICÁVEL PARA PAUSAR */}
                <div
                    onClick={togglePause}
                    style={{
                        pointerEvents: 'auto',
                        color: isActive ? 'white' : '#FFD700',
                        cursor: 'pointer',
                        textDecoration: isActive ? 'none' : 'underline',
                        background: isActive ? 'transparent' : 'rgba(0,0,0,0.3)',
                        padding: '0 10px',
                        borderRadius: '10px'
                    }}
                    title="Clique para Pausar/Menu"
                >
                    {isActive ? '⏱️ ' : '⏸️ '} {formatTime(seconds)}
                </div>
            </div>

            {/* --- 4. LINHA DE PESCA (COM ROTAÇÃO E ESCALA GRADATIVAS REAIS) --- */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, overflow: 'visible' }}>
                {rodState !== 'idle' && (() => {
                    const startX = rodTipPos.x;
                    const startY = rodTipPos.y;
                    const drawHookX = hookPos.x;
                    const drawHookY = hookPos.y;
                    const controlX = lineControl.x;
                    const controlY = lineControl.y;

                    let charToShow = null;
                    let fishDir = -1;
                    if (caughtFishChar) {
                        charToShow = (typeof caughtFishChar === 'object') ? caughtFishChar.char : caughtFishChar;
                        if (typeof caughtFishChar === 'object') fishDir = caughtFishChar.direction;
                    }

                    const isReeling = rodState === 'reeling';
                    // 1. ESCALA: 
                    // Tensão = 0.1 (Grande) -> Recolhendo = 0.05 (Pequeno)
                    const currentScale = isReeling ? 0.05 : 0.085;

                    // 2. ROTAÇÃO:
                    // Aqui está o segredo para girar suavemente:
                    let rotationToUse;

                    if (caughtFishChar) {
                        if (isReeling) {
                            // FASE B: ESTÁ SUBINDO
                            // Gira para 90 ou -90 (Em pé)
                            rotationToUse = fishDir === 1 ? -90 : 90;
                        } else {
                            // FASE A: ACABOU DE FISGAR (TENSÃO)
                            // Mantém em 0 (Deitado) para não "pular" para 90 de uma vez.
                            // Assim, quando mudar para a Fase B, ele vai animar de 0 até 90.
                            rotationToUse = 0;
                        }
                    } else {
                        // SEM PEIXE: Segue a física da linha
                        rotationToUse = currentRotation;
                    }

                    return (
                        <g>
                            {/* LINHA */}
                            <path d={`M${startX},${startY} Q${controlX},${controlY} ${drawHookX},${drawHookY}`} stroke="#e4e4e438" strokeWidth="2" fill="none" />

                            {/* GRUPO PONTA DA LINHA */}
                            <g style={{ transform: `translate(${drawHookX}px, ${drawHookY}px)` }}>

                                {/* 1. ANZOL VAZIO */}
                                {!charToShow && (
                                    <g style={{
                                        transform: `rotate(${rotationToUse}deg) ${isReeling ? 'scale(0.35)' : 'scale(0.7)'}`,
                                        transition: isReeling ? 'transform 3s ease-in-out' : 'none',
                                        transformOrigin: '0 0'
                                    }}>
                                        <path d="M0,0 L0,20 Q0,35 15,35 L18,28" stroke="#333" strokeWidth="3" fill="none" />
                                        <path d="M12,30 Q18,25 22,30 Q26,35 30,30" stroke="#FF5722" strokeWidth="5" fill="none" strokeLinecap="round" className="worm-dangle" />
                                    </g>
                                )}

                                {/* 2. PEIXE FISGADO (AGORA GIRA SUAVE) */}
                                {charToShow && (
                                    <g style={{
                                        // O CSS transition vai animar tanto o rotate (de 0 para 90) quanto o scale (de 0.1 para 0.05)
                                        transform: `rotate(${rotationToUse}deg) scale(${currentScale})`,
                                        transition: isReeling ? 'transform 3s ease-in-out' : 'transform 0.2s',
                                        transformOrigin: '0 0'
                                    }}>
                                        <g transform={`scale(${fishDir === 1 ? -1 : 1}, 1)`}>
                                            {/* SEU AJUSTE DE POSIÇÃO (-250) */}
                                            <g transform="translate(-350, -300)">
                                                {renderFishSVG({ char: charToShow, caught: true, direction: 1 }, true)}
                                            </g>
                                        </g>
                                    </g>
                                )}
                            </g>
                        </g>
                    );
                })()}
            </svg>

            {/* --- 5. MODAIS (MENU NOVO) --- */}
            {(gameState === 'menu' || gameState === 'game_over' || gameState === 'level_complete') && (
                <div className="overlay">
                    <div className="modal-card">

                        {/* TÍTULO DINÂMICO */}
                        <h1>
                            {gameState === 'game_over' ? 'Fim de Jogo!' :
                                gameState === 'level_complete' ? 'Muito Bem! 🌟' :
                                    gameMode ? 'JOGO PAUSADO ⏸️' : '🎣 Educação Divergente'}
                        </h1>

                        {/* INFO DO NÍVEL (Se completou) */}
                        {gameState === 'level_complete' && <p>Palavra: <strong>{currentWord}</strong></p>}

                        {/* --- MENU PRINCIPAL (SELEÇÃO DE MODO) --- */}
                        {gameState === 'menu' && !gameMode && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <p>Escolha o que quer aprender hoje:</p>
                                <button className="btn-primary" style={{ background: '#4CAF50' }} onClick={() => selectMode('PORT')}>
                                    📖 Português (ABC)
                                </button>
                                <button className="btn-primary" style={{ background: '#2196F3' }} onClick={() => selectMode('MATH')}>
                                    🔢 Matemática (1+1)
                                </button>
                            </div>
                        )}

                        {/* --- MENU DE PAUSA (CONTINUAR) --- */}
                        {gameState === 'menu' && gameMode && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

                                {/* 1. BOTÃO CONTINUAR */}
                                {!showHintText && (
                                    <button className="btn-primary" onClick={togglePause}>
                                        ▶️ Continuar Jogo
                                    </button>
                                )}

                                {/* 2. ÁREA DA DICA */}
                                {showHintText ? (
                                    <div style={{
                                        background: '#FFF9C4',
                                        padding: '15px',
                                        borderRadius: '10px',
                                        border: '2px dashed #FBC02D',
                                        color: '#F57F17',
                                        fontSize: '1.2rem',
                                        animation: 'popIn 0.3s'
                                    }}>
                                        <strong>💡 DICA:</strong><br />
                                        {currentHint}
                                        <br />
                                        <button
                                            style={{
                                                marginTop: '10px',
                                                background: 'transparent',
                                                border: '1px solid #FBC02D',
                                                borderRadius: '5px',
                                                padding: '5px 10px',
                                                cursor: 'pointer'
                                            }}
                                            onClick={() => setShowHintText(false)}
                                        >
                                            Fechar Dica
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        className="btn-primary"
                                        style={{ background: '#FFC107', color: '#333' }}
                                        onClick={() => setShowHintText(true)}
                                    >
                                        💡 Ver Dica
                                    </button>
                                )}

                                {/* 3. BOTÃO SAIR */}
                                {!showHintText && (
                                    <button className="btn-primary" style={{ background: '#f44336', fontSize: '16px' }} onClick={resetToMainMenu}>
                                        🏠 Menu Principal (Sair)
                                    </button>
                                )}
                            </div>
                        )}

                        {/* --- BOTÃO DE PRÓXIMO NÍVEL --- */}
                        {gameState === 'level_complete' && (
                            <button className="btn-primary" onClick={nextLevel}>
                                Próximo Nível ▶️
                            </button>
                        )}

                        {/* --- GAME OVER --- */}
                        {gameState === 'game_over' && (
                            <button className="btn-primary" onClick={resetToMainMenu}>
                                🔄 Jogar Novamente
                            </button>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
};

export default FishingGame; 