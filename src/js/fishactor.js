/* ARQUIVO: src/components/FishActor.js */

import React, { useState, useEffect, useRef } from 'react';

// =====================================================================
// [BLOCO 1] COMPONENTE FISH ACTOR
// Responsável por renderizar um único peixe com comportamento autônomo.
// =====================================================================
const FishActor = ({ id, text, isTarget, containerSize }) => {
    // Estado para controlar a "personalidade" visual do peixe
    const [mood, setMood] = useState('idle'); // 'idle', 'excited', 'shocked', 'cheeky'

    // Refs para posição e velocidade (evita re-renderizar o componente a cada frame)
    const pos = useRef({
        x: 200 + Math.random() * (containerSize.width - 300),
        y: Math.random() * (containerSize.height * 0.5),
        dx: (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random()),
        dy: (Math.random() > 0.5 ? 1 : -1) * 0.3,
        facing: 1 // 1 = direita, -1 = esquerda
    });

    const fishRef = useRef(null); // Referência ao elemento DOM do peixe

    // ===================================================================
    // [BLOCO 2] LOOP DE ANIMAÇÃO (FÍSICA)
    // Usa requestAnimationFrame para movimento fluido e performático.
    // ===================================================================
    useEffect(() => {
        let animationFrameId;

        const updatePosition = () => {
            const p = pos.current;

            // Lógica de Movimento
            if (mood === 'shocked') {
                // Se chocado (pego), não se move ou treme levemente
            } else if (mood === 'cheeky') {
                // Fuga rápida
                p.x += 8;
                // Lógica de reset ou desaparecimento seria gerenciada pelo pai ou aqui
            } else {
                // Nado Normal (Bate e Volta)
                p.x += p.dx;
                p.y += p.dy;

                // Colisão com as bordas
                if (p.x <= 0 || p.x >= containerSize.width - 120) p.dx *= -1;
                if (p.y <= 0 || p.y >= containerSize.height * 0.5) p.dy *= -1;
            }

            // Define a direção do olhar
            p.facing = (p.dx > 0 || mood === 'cheeky') ? -1 : 1;

            // Aplica a transformação diretamente no DOM (Performance Máxima)
            if (fishRef.current) {
                fishRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scaleX(${p.facing})`;
            }

            animationFrameId = requestAnimationFrame(updatePosition);
        };

        // Inicia o loop
        updatePosition();

        // Limpeza ao desmontar
        return () => cancelAnimationFrame(animationFrameId);
    }, [mood, containerSize]); // Recria o loop se o humor ou tamanho da tela mudar

    // ===================================================================
    // [BLOCO 3] RENDERIZAÇÃO DO SVG DINÂMICO
    // Altera expressões faciais baseado no estado 'mood'.
    // ===================================================================

    // Configurações visuais baseadas no humor
    const getEyeAttributes = () => {
        switch (mood) {
            case 'excited': return { r: 7, fill: 'white', stroke: 'black' };
            case 'shocked': return { r: 4, fill: 'black', stroke: 'none' };
            default: return { r: 5, fill: 'black', stroke: 'none' };
        }
    };

    const getMouthPath = () => {
        switch (mood) {
            case 'excited': return 'M 85 45 Q 90 55 95 45'; // Sorriso aberto
            case 'shocked': return 'M 90 45 A 5 5 0 1 1 90 55'; // Boca em 'O'
            case 'cheeky': return 'M 85 45 Q 90 40 95 45'; // Sorriso ladino
            default: return 'M 85 45 Q 90 45 95 45'; // Neutro
        }
    };

    const eyeAttrs = getEyeAttributes();
    const mouthPath = getMouthPath();

    return (
        <div
            ref={fishRef}
            className="fish-actor"
            style={{
                position: 'absolute',
                width: '120px',
                height: '80px',
                cursor: 'pointer',
                willChange: 'transform' // Dica para o navegador otimizar
            }}
        // Aqui você conectaria os eventos de clique do jogo principal
        // onClick={() => ...} 
        >
            <svg viewBox="0 0 120 80" width="100%" height="100%">
                {/* Corpo e Cauda */}
                <path d="M 10 40 L 30 20 L 30 60 Z" fill="#FF7043" />
                <ellipse cx="70" cy="40" rx="50" ry="30" fill={isTarget ? '#FFD54F' : '#FF7043'} />

                {/* Rosto Expressivo */}
                <g className="face">
                    <circle cx="75" cy="35" r={eyeAttrs.r} fill={eyeAttrs.fill} stroke={eyeAttrs.stroke} />
                    <path d={mouthPath} stroke="black" strokeWidth="3" fill="none" />
                </g>

                {/* Texto/Letra */}
                <text x="50%" y="60%" textAnchor="middle" fill="#3E2723" fontSize="24" fontWeight="bold" fontFamily="Verdana">
                    {text}
                </text>
            </svg>
        </div>
    );
};

export default FishActor;