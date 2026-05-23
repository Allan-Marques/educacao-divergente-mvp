const AudioSys = {
    ctx: null,

    init: function() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    // Função genérica para criar tons
    playTone: function(freq, type, duration, vol=0.1) {
        if (!this.ctx) this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = type;
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },

    // Sons Específicos do Game Design
    playCharge: () => AudioSys.playTone(300, 'triangle', 0.05, 0.05), // Tique-tique da barra
    playCast: () => AudioSys.playTone(400, 'sine', 0.6, 0.2), // Som de arremesso
    playSplash: () => AudioSys.playTone(100, 'square', 0.2, 0.1), // Barulho d'água
    playFail: () => AudioSys.playTone(150, 'sawtooth', 0.4, 0.2), // Som "engraçado" de erro
    
    playSuccess: () => { // Acorde de Vitória (C Major)
        AudioSys.playTone(523.25, 'sine', 0.4); 
        setTimeout(() => AudioSys.playTone(659.25, 'sine', 0.4), 100); 
        setTimeout(() => AudioSys.playTone(783.99, 'sine', 0.6), 200); 
    }
};