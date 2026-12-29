// Real recordings (public/s, sources in public/s/SOURCES.md) with a synthesised fallback for every cue.
let ac, out, noise, on = localStorage.ccMute !== '1', beat = null, step = 0, next = 0, heat = 0, bus, guns, meter
const buf = {}, loops = {}
// cue -> [files, volume, pitch spread]
const BANK = { drone: [['pop1', 'pop2', 'pop3'], .5, .16], cruise: [['blast1', 'blast2'], .6, .1], hyper: [['big1', 'big2'], .95, .05], boom: [['big1', 'big2'], 1, .06], far: [['far'], .5, .1], launch: [['launch'], .42, .1], sam: [['whoosh'], .22, .2], gun: [['gun1', 'gun2'], .5, .06],
  kill: [['pop1', 'pop3'], .4, .2], build: [['hammer'], .5, .08], cash: [['cash'], .5, .03], alarm: [['siren'], .32, 0], lock: [['lock'], .4, 0], pass: [['whoosh'], .5, .1], hit: [['clank'], .7, .1], flare: [['launch'], .35, .2], heli: [['heli'], .3, .03], news: [['radio'], .3, 0], rubble: [['rubble'], .5, .1],
  mgtail: [['mgtail'], .2, .04], shot: [['shot1', 'shot2', 'shot3'], 1, .05], casing: [['casing'], .3, .2], whiz: [['whiz1', 'whiz2', 'whiz3'], .5, .12], tvoff: [['tvoff'], .6, 0], dive: [['fpv'], .4, .1] }
const LOOP = { fpv: ['fpv', .34], sea: ['sea', .1], swarm: ['swarm', .2], static: ['static', .32] }
export const isOn = () => on
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return }
  ac = new (window.AudioContext || window.webkitAudioContext)()
  const c = ac.createDynamicsCompressor(); c.threshold.value = -16; out = ac.createGain(); out.gain.value = on ? .8 : 0; out.connect(c).connect(ac.destination); bus = ac.createGain(); bus.gain.value = .5; bus.connect(out)
  // the gun has its own dry channel, so nothing squashes the shots
  guns = ac.createGain(); guns.gain.value = on ? .95 : 0; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -5; lim.ratio.value = 12; lim.attack.value = .001; lim.release.value = .04; guns.connect(lim).connect(ac.destination); meter = ac.createAnalyser(); meter.fftSize = 2048; guns.connect(meter)
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  fetch('s/list.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(l => l.forEach(n => fetch(`s/${n}.mp3`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { buf[n] = b }).catch(() => {}))).catch(() => {})
}
export function toggle() { on = !on; localStorage.ccMute = on ? '0' : '1'; if (out) { out.gain.setTargetAtTime(on ? .8 : 0, ac.currentTime, .03); guns.gain.setTargetAtTime(on ? .95 : 0, ac.currentTime, .03) } return on }
// quiet the music and the rest while the player is on the gun
export const duck = v => { if (bus) { bus.gain.setTargetAtTime(.5 * v, ac.currentTime, .15); out.gain.setTargetAtTime(on ? .8 * (v < 1 ? .72 : 1) : 0, ac.currentTime, .15) } }
export const level = () => { const d = new Float32Array(2048); meter?.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((s, x) => s + x * x, 0) / 2048) }
const tone = (t, type, f0, f1, len, vol, to = bus) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(to); o.start(t); o.stop(t + len) }
const hiss = (t, type, f0, f1, len, vol, q = 1, to = bus) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(to); s.start(t, Math.random()); s.stop(t + len) }
const last = {}, GAP = { shot: .04, drone: .07, kill: .06, sam: .12, alarm: 7, launch: .3, gun: .3, heli: 2, dive: .22, casing: .12, far: .12 }
export function play(name, vol = 1, rate = 1) {
  if (!ac || !on) return
  const t = ac.currentTime; if (t - (last[name] ?? -9) < (GAP[name] ?? .05)) return; last[name] = t
  if (name === 'shot') { // one round of the twin gun: recorded crack, a low thump, a click of the breech
    const f = buf['shot' + (1 + Math.floor(Math.random() * 3))]; if (f) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = f; s.playbackRate.value = .8 + Math.random() * .08; g.gain.value = .95 * vol; s.connect(g).connect(guns); s.start() } else hiss(t, 'lowpass', 5200, 300, .09, .8 * vol, 1, guns)
    tone(t, 'sine', 165, 46, .1, .85 * vol, guns); hiss(t, 'highpass', 3200, 2600, .022, .4 * vol, 1, guns); return }
  const B = BANK[name], files = B?.[0].filter(f => buf[f])
  if (files?.length) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[files[Math.floor(Math.random() * files.length)]]; s.playbackRate.value = rate * (1 + (Math.random() - .5) * 2 * B[2]); g.gain.value = B[1] * vol; s.connect(g).connect(out); s.start(); if (name === 'dive') { s.playbackRate.linearRampToValueAtTime(rate * 1.9, t + .9); s.playbackRate.linearRampToValueAtTime(rate * .7, t + 1.6); g.gain.setValueAtTime(B[1] * vol, t + .9); g.gain.linearRampToValueAtTime(0, t + 1.7); s.stop(t + 1.75) } if (name === 'boom' || name === 'hyper') tone(t, 'sine', 80, 24, .9, .8 * vol); return }
  switch (name) {
    case 'drone': hiss(t, 'lowpass', 2600, 160, .3, .3); tone(t, 'sine', 120, 40, .25, .4); break
    case 'cruise': hiss(t, 'lowpass', 3000, 90, .6, .5); tone(t, 'sine', 105, 30, .5, .7); break
    case 'hyper': case 'boom': hiss(t, 'lowpass', 5000, 50, 1.4, .8 * vol); tone(t, 'sine', 95, 22, 1.1, vol); break
    case 'launch': case 'flare': hiss(t, 'bandpass', 500, 2600, .5, .22, 1.4); break
    case 'sam': case 'pass': hiss(t, 'bandpass', 1800, 5200, .16, .09, 2); break
    case 'gun': for (let i = 0; i < 5; i++) hiss(t + i * .09, 'lowpass', 1800, 200, .08, .3 * vol); break
    case 'kill': hiss(t, 'highpass', 2500, 900, .14, .16); tone(t, 'triangle', 700 * rate, 170, .12, .13); break
    case 'click': tone(t, 'square', 900, 700, .035, .05); break
    case 'tick': tone(t, 'triangle', 660 * rate, 640 * rate, .07, .16); break
    case 'build': tone(t, 'square', 180, 170, .06, .12); hiss(t + .06, 'bandpass', 2200, 1200, .08, .2, 3); break
    case 'cash': tone(t, 'square', 990, 990, .05, .06); tone(t + .06, 'square', 1480, 1480, .09, .06); break
    case 'level': [330, 415, 494, 659].forEach((f, i) => tone(t + i * .06, 'sawtooth', f, f, .22, .09)); break
    case 'no': tone(t, 'sawtooth', 150, 110, .12, .1); break
    case 'lock': tone(t, 'square', 1250, 1250, .06, .1); break
    case 'hit': hiss(t, 'bandpass', 1400, 300, .16, .5, 2); break
    case 'news': tone(t, 'square', 740, 740, .07, .06); tone(t + .1, 'square', 740, 740, .07, .06); break
    case 'alarm': tone(t, 'sawtooth', 520, 760, .22, .09); tone(t + .26, 'sawtooth', 520, 760, .22, .09); break
    case 'power': tone(t, 'sawtooth', 420, 30, .9, .2); break
    case 'crickets': for (let i = 0; i < 26; i++) for (let j = 0; j < 3; j++) tone(t + i * .13 + j * .026 + (i % 3) * .01, 'triangle', 4300 + (i % 4) * 160, 4500 + (i % 4) * 160, .022, .16 + i * .006); tone(t, 'sawtooth', 60, 110, 2.4, .12); break
    case 'rods': tone(t, 'sine', 2600, 90, 1.5, .28); hiss(t, 'bandpass', 5200, 240, 1.6, .3, 1.2); break
    case 'win': [220, 277, 330, 440].forEach((f, i) => tone(t + i * .13, 'sawtooth', f, f, .34, .12)); break
    case 'lose': [220, 196, 165, 110].forEach((f, i) => tone(t + i * .2, 'sawtooth', f, f * .97, .4, .12)); break
  }
}
export function loop(name, want, rate = 1) {
  if (!ac) return
  let l = loops[name]
  if (want && !l) {
    const g = ac.createGain(); g.gain.value = 0; g.connect(out); const [file, vol] = LOOP[name]; let s, base = 1
    if (buf[file]) { s = ac.createBufferSource(); s.buffer = buf[file]; s.loop = true; s.loopStart = .06; s.loopEnd = s.buffer.duration - .06 } else if (name === 'fpv') { s = ac.createOscillator(); s.type = 'sawtooth'; s.frequency.value = 118; base = 118 } else return
    s.connect(g); s.start(); l = loops[name] = { s, g, base }; g.gain.setTargetAtTime(buf[file] ? vol : .05, ac.currentTime, name === 'mgloop' ? .01 : .12)
  }
  if (!l) return
  if (!want) { const cut = name === 'mgloop' ? .012 : .06; l.g.gain.cancelScheduledValues(ac.currentTime); l.g.gain.setTargetAtTime(0, ac.currentTime, cut); l.s.stop(ac.currentTime + cut * 6); delete loops[name]; return }
  (l.s.playbackRate || l.s.frequency).setTargetAtTime(l.base * rate, ac.currentTime, .08)
}
// half-time 808 loop, hats get busier as the war heats up
export function music(start) { clearInterval(beat); beat = null; if (start && ac) { step = 0; next = ac.currentTime + .08; beat = setInterval(tick, 50) } }
export const setHeat = h => { heat = h }
const S16 = 60 / 142 / 4, ROOT = [41.2, 41.2, 49, 36.7]
function tick() {
  if (ac.currentTime > next + 1) next = ac.currentTime
  while (next < ac.currentTime + .14) {
    const i = step % 16, bar = Math.floor(step / 16) % 4, r = ROOT[bar]
    if (on) {
      if (i === 0 || i === 10 || i === 6 && bar % 2) { tone(next, 'sine', r * 3, r, .1, .42); tone(next, 'triangle', r * 1.01, r, .42, .32) }
      if (i === 8) { hiss(next, 'bandpass', 1900, 1300, .16, .24, .8); tone(next, 'triangle', 210, 150, .08, .16) }
      if (i % (heat > .5 ? 1 : 2) === 0) hiss(next, 'highpass', 8000, 9000, i % 4 === 2 ? .07 : .03, .055)
      if (heat > .3 && [3, 6, 11, 14].includes(i)) tone(next, 'sawtooth', r * 4 * (i === 11 ? 1.189 : 1), r * 4, .09, .035)
    }
    step++; next += S16
  }
}
export const stats = () => ({ loaded: Object.keys(buf).length, state: ac?.state, loops: Object.keys(loops) })
