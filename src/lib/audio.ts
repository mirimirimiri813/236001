export const audioManager = {
    ctx: null as AudioContext | null,
    nextNoteTime: 0,
    noteIdx: 0,
    scheduleId: null as number | null,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    },

    scheduleBgm() {
        if (!this.ctx) return;
        const lookahead = 0.1; 
        
        while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
            // A simple, happy, and child-friendly melody (like Frère Jacques)
            const notes = [
                261.63, 293.66, 329.63, 261.63, // C4 D4 E4 C4
                261.63, 293.66, 329.63, 261.63, // C4 D4 E4 C4
                329.63, 349.23, 392.00, 0,      // E4 F4 G4 (rest)
                329.63, 349.23, 392.00, 0       // E4 F4 G4 (rest)
            ];
            
            const freq = notes[this.noteIdx];
            
            if (freq > 0) {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                
                osc.type = 'triangle';
                osc.frequency.value = freq;
                
                gain.gain.setValueAtTime(0, this.nextNoteTime);
                gain.gain.linearRampToValueAtTime(0.04, this.nextNoteTime + 0.05); // soft volume
                gain.gain.exponentialRampToValueAtTime(0.001, this.nextNoteTime + 0.4);
                
                osc.start(this.nextNoteTime);
                osc.stop(this.nextNoteTime + 0.5);
            }
            
            this.nextNoteTime += 0.5; // Every 500ms
            this.noteIdx = (this.noteIdx + 1) % notes.length;
        }
        
        this.scheduleId = requestAnimationFrame(() => this.scheduleBgm());
    },

    startBgm() {
        this.init();
        if (this.scheduleId !== null) return; // already playing
        this.nextNoteTime = this.ctx!.currentTime + 0.1;
        this.noteIdx = 0;
        this.scheduleBgm();
    },

    stopBgm() {
        if (this.scheduleId !== null) {
            cancelAnimationFrame(this.scheduleId);
            this.scheduleId = null;
        }
    },

    playCorrect() {
        this.init();
        const ctx = this.ctx!;
        const now = ctx.currentTime;
        
        const playDing = (freq: number, time: number) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.2, time + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.5);
            
            osc.start(time);
            osc.stop(time + 0.6);
        };
        
        // "딩-동-댕!" (C5 - E5 - C6)
        playDing(523.25, now);       // 딩
        playDing(659.25, now + 0.15); // 동
        playDing(1046.50, now + 0.3); // 댕
    },

    playWrong() {
        this.init();
        const ctx = this.ctx!;
        const now = ctx.currentTime;
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        
        // "잉~" (Start somewhat high, bend down)
        osc.frequency.setValueAtTime(350, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.4);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.1, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        
        osc.start(now);
        osc.stop(now + 0.4);
    },

    playVictory() {
        this.init();
        const ctx = this.ctx!;
        const now = ctx.currentTime;
        
        const playNote = (freq: number, time: number, duration: number, type: OscillatorType, vol = 0.1) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(vol, time + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
            
            osc.start(time);
            osc.stop(time + duration + 0.1);
        };
        
        // Trumpet/Horn like fanfare (C major triad fanfare)
        const timings = [0, 0.15, 0.3, 0.5];
        const melody = [392.00, 392.00, 392.00, 523.25]; // G4 G4 G4 C5
        const harmony1 = [329.63, 329.63, 329.63, 392.00]; // E4 E4 E4 G4
        const harmony2 = [261.63, 261.63, 261.63, 329.63]; // C4 C4 C4 E4
        const bass = [130.81, 130.81, 130.81, 130.81]; // C3
        const chords = [
            [], [], [], [261.63, 659.25, 1046.50] // C4, E5, C6 on the last note
        ];
        
        const dur = [0.15, 0.15, 0.2, 2.0];

        for (let i = 0; i < 4; i++) {
            const t = now + timings[i];
            const d = dur[i];
            
            playNote(melody[i], t, d, 'square', 0.08); 
            playNote(melody[i], t, d, 'sawtooth', 0.05); 
            playNote(harmony1[i], t, d, 'square', 0.06); 
            playNote(harmony2[i], t, d, 'square', 0.06);
            playNote(bass[i], t, d, 'triangle', 0.15);
            playNote(bass[i] / 2, t, d, 'sine', 0.15); 
            
            chords[i].forEach(freq => {
                playNote(freq, t, d, 'sine', 0.05);
            });
        }
    }
};
