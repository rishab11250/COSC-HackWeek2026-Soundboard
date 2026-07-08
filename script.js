// soundboard — 15 synthesized sounds using Web Audio API

const sounds = [
    { id: 'kick',   icon: '🥁', name: 'kick' },
    { id: 'snare',  icon: '🥾', name: 'snare' },
    { id: 'hihat',  icon: '🔔', name: 'hi-hat' },
    { id: 'clap',   icon: '👏', name: 'clap' },
    { id: 'boom',   icon: '💥', name: 'boom' },
    { id: 'pop',    icon: '🫧',  name: 'pop' },
    { id: 'click',  icon: '🖱️', name: 'click' },
    { id: 'laser',  icon: '🔫', name: 'laser' },
    { id: 'chime',  icon: '🔔', name: 'chime' },
    { id: 'scratch',icon: '💿', name: 'scratch' },
    { id: 'alarm',  icon: '🚨', name: 'alarm' },
    { id: 'bass',   icon: '🎸', name: 'bass' },
    { id: 'bell',   icon: '🔕', name: 'bell' },
    { id: 'zap',    icon: '⚡', name: 'zap' },
    { id: 'whoosh', icon: '🌪️', name: 'whoosh' },
];

let volume = 0.75;
const activeNodes = [];

let audioCtx = null;

function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

// ---- SOUND SYNTHESIS ----

function playSound(id) {
    const ctx = getCtx();
    const master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);
    activeNodes.push(master);

    setTimeout(() => {
        const idx = activeNodes.indexOf(master);
        if (idx !== -1) activeNodes.splice(idx, 1);
    }, 2000);

    const now = ctx.currentTime;
    const dur = 0.3;

    switch (id) {
        case 'kick': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(40, now + dur);
            gain.gain.setValueAtTime(0.8, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + dur);
            break;
        }
        case 'snare': {
            const noise = ctx.createBufferSource();
            const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.15), ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            noise.buffer = buf;
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.6, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 1000;
            noise.connect(filter).connect(gain).connect(master);
            noise.start(now); noise.stop(now + 0.15);
            // tone
            const osc = ctx.createOscillator();
            const g2 = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = 180;
            g2.gain.setValueAtTime(0.3, now);
            g2.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.connect(g2).connect(master);
            osc.start(now); osc.stop(now + 0.1);
            break;
        }
        case 'hihat': {
            const noise = ctx.createBufferSource();
            const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.08), ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            noise.buffer = buf;
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.4, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 5000;
            noise.connect(filter).connect(gain).connect(master);
            noise.start(now); noise.stop(now + 0.08);
            break;
        }
        case 'clap': {
            for (let j = 0; j < 3; j++) {
                const t = now + j * 0.015;
                const noise = ctx.createBufferSource();
                const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.06), ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
                noise.buffer = buf;
                const gain = ctx.createGain();
                const vol = j === 2 ? 0.5 : 0.2;
                gain.gain.setValueAtTime(vol, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = 2000;
                noise.connect(filter).connect(gain).connect(master);
                noise.start(t); noise.stop(t + 0.06);
            }
            break;
        }
        case 'boom': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(80, now);
            osc.frequency.exponentialRampToValueAtTime(20, now + 0.8);
            gain.gain.setValueAtTime(1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.8);
            break;
        }
        case 'pop': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);
            gain.gain.setValueAtTime(0.5, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.08);
            break;
        }
        case 'click': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.value = 1000;
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.03);
            break;
        }
        case 'laser': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(2000, now + 0.1);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.25);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 3000;
            osc.connect(filter).connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.25);
            break;
        }
        case 'chime': {
            [523, 659, 784].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                const t = now + i * 0.06;
                gain.gain.setValueAtTime(0.3, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
                osc.connect(gain).connect(master);
                osc.start(t); osc.stop(t + 0.6);
            });
            break;
        }
        case 'scratch': {
            const noise = ctx.createBufferSource();
            const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.3), ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            noise.buffer = buf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(800, now);
            filter.frequency.linearRampToValueAtTime(4000, now + 0.15);
            filter.frequency.linearRampToValueAtTime(200, now + 0.3);
            filter.Q.value = 5;
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
            noise.connect(filter).connect(gain).connect(master);
            noise.start(now); noise.stop(now + 0.3);
            break;
        }
        case 'alarm': {
            const toggle = (freq, t, dur) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'square';
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.3, t);
                gain.gain.linearRampToValueAtTime(0, t + dur);
                osc.connect(gain).connect(master);
                osc.start(t); osc.stop(t + dur);
            };
            for (let i = 0; i < 6; i++) {
                const t = now + i * 0.15;
                toggle(i % 2 ? 440 : 880, t, 0.13);
            }
            break;
        }
        case 'bass': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 65;
            gain.gain.setValueAtTime(0.7, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.5);
            break;
        }
        case 'bell': {
            [880, 1320, 1760].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                const t = now;
                gain.gain.setValueAtTime(0.2 / (i + 1), t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
                osc.connect(gain).connect(master);
                osc.start(t); osc.stop(t + 1.2);
            });
            break;
        }
        case 'zap': {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(3000, now);
            osc.frequency.exponentialRampToValueAtTime(200, now + 0.2);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.connect(gain).connect(master);
            osc.start(now); osc.stop(now + 0.2);
            break;
        }
        case 'whoosh': {
            const noise = ctx.createBufferSource();
            const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.4), ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            noise.buffer = buf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(200, now);
            filter.frequency.linearRampToValueAtTime(8000, now + 0.3);
            filter.frequency.linearRampToValueAtTime(200, now + 0.4);
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.linearRampToValueAtTime(0.4, now + 0.15);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            noise.connect(filter).connect(gain).connect(master);
            noise.start(now); noise.stop(now + 0.4);
            break;
        }
    }
}

// ---- STOP ALL ----

function stopAll() {
    while (activeNodes.length) {
        const node = activeNodes.pop();
        try { node.disconnect(); } catch {}
    }
    if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
    }
    document.querySelectorAll('.sound-btn.playing').forEach(b => b.classList.remove('playing'));
}

// ---- VOLUME ----

const volSlider = document.getElementById('volumeSlider');
const volValue = document.getElementById('volValue');
volSlider.addEventListener('input', () => {
    volume = volSlider.value / 100;
    volValue.textContent = Math.round(volume * 100) + '%';
});

// ---- BUILD GRID ----

const grid = document.getElementById('soundGrid');

sounds.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'sound-btn';
    btn.dataset.id = s.id;

    const icon = document.createElement('span');
    icon.className = 'sound-icon';
    icon.textContent = s.icon;

    const name = document.createElement('span');
    name.className = 'sound-name';
    name.textContent = s.name;

    btn.appendChild(icon);
    btn.appendChild(name);

    btn.addEventListener('click', () => {
        playSound(s.id);
        btn.classList.add('playing');
        setTimeout(() => btn.classList.remove('playing'), 300);
    });

    grid.appendChild(btn);
});

// ---- STOP ALL ----

document.getElementById('stopAllBtn').addEventListener('click', stopAll);
