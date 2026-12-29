"""CUBA COMMAND film score: 17.6 s, 150 BPM. Trap low end with Cuban percussion (clave, congas, timbales) and brass stabs, all synthesised;
guns, launches and blasts are the game's own CC0 recordings (../sfx-src/SOURCES.md). usage: python3 audio.py out/mix.wav"""
import sys, wave, subprocess, os
import numpy as np
SR, L, B, GAIN = 48000, 17.6, .4, .62
HERE = os.path.dirname(os.path.abspath(__file__))
N = int(SR * L); R = np.random.default_rng(7); dry = np.zeros((N, 2)); low = np.zeros(N); drums = np.zeros((N, 2)); sfx = np.zeros((N, 2)); duck = np.ones(N)
T = lambda d: np.arange(int(SR * d)) / SR
def filt(x, lo=None, hi=None, o=3):
    f = np.fft.rfftfreq(len(x), 1 / SR); X = np.fft.rfft(x); g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** (2 * o))
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * o))
    return np.fft.irfft(X * g, len(x))
def put(bus, x, t, g=1., pan=0.):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N - i)] * g
    if bus.ndim == 1: bus[i:i + len(x)] += x
    else: bus[i:i + len(x), 0] += x * np.sqrt(.5 - pan / 2) * 1.414; bus[i:i + len(x), 1] += x * np.sqrt(.5 + pan / 2) * 1.414
def norm(x): return x / (np.abs(x).max() + 1e-9)
noise = lambda d: R.standard_normal(int(SR * d))
def fade(x, a=.001, r=.01): n, m = int(a * SR) + 1, int(r * SR) + 1; x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def kick(): t = T(.32); f = 46 + 190 * np.exp(-t * 42); return fade(np.tanh(2.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)) + .35 * filt(noise(.32), 2500) * np.exp(-t * 260))
def s808(freq, d, slide=None, drive=2.4):
    t = T(d); f = np.full_like(t, freq)
    if slide: k = np.clip((t - d * .45) / (d * .3), 0, 1); f = freq * (slide / freq) ** k
    f = f * (1 + 1.4 * np.exp(-t * 55)); return fade(np.tanh(drive * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 1.7 / d), .002, .05)
def clap(): t = T(.3); x = filt(noise(.3), 900, 7500); e = sum(np.where(t >= o, np.exp(-(t - o) * (190 if o < .03 else 19)), 0) for o in (0, .011, .022, .033)); return fade(norm(x * e) + .5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 32))
def hat(d=.05): t = T(d + .02); return fade(norm(filt(noise(d + .02), 7500)) * np.exp(-t * 5 / d))
def boom(d=1.3): t = T(d); return fade(np.tanh(3 * np.sin(2 * np.pi * np.cumsum(33 + 70 * np.exp(-t * 9)) / SR) * np.exp(-t * 3)) + .5 * norm(filt(noise(d), 60, 900)) * np.exp(-t * 6))
# recordings: cut from the loudest moment after `a`, `pre` seconds of attack kept
RAW = {}
def rec(name, a=0., d=1., pre=.01, rate=1., lo=None, hi=None, onset=True):
    if name not in RAW: RAW[name] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f'{HERE}/../sfx-src/{name}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
    x = RAW[name][int(a * SR):]
    if onset: p = np.argmax(np.abs(x[:int(min(len(x), 6 * SR))])); x = x[max(0, p - int(pre * SR)):]
    n = int(d * SR); idx = np.arange(int(n)) * rate; idx = idx[idx < len(x) - 1]; x = np.interp(idx, np.arange(len(x)), x); x = filt(x, lo, hi) if lo or hi else x
    return norm(fade(x, .001, min(.15, d * .3)))
def conga(f, slap=0): t = T(.26); return fade(np.sin(2 * np.pi * np.cumsum(f * (1 + .35 * np.exp(-t * 60))) / SR) * np.exp(-t * (30 if slap else 15)) + (.8 if slap else .25) * norm(filt(noise(.26), 900, 5200)) * np.exp(-t * (75 if slap else 160)))
def clave(): t = T(.07); return fade(np.tanh(2 * np.sin(2 * np.pi * 1180 * t) * np.exp(-t * 85)) + .3 * norm(filt(noise(.07), 2000, 6000)) * np.exp(-t * 260))
def timbale(f): t = T(.2); return fade(np.sin(2 * np.pi * f * t) * np.exp(-t * 20) + .6 * np.sin(2 * np.pi * f * 1.59 * t) * np.exp(-t * 28) + .55 * norm(filt(noise(.2), 1500, 9000)) * np.exp(-t * 42))
def brass(fs, d=.22, bright=3800):  # a section: saws that open and close with the lip
    t = T(d); x = sum(sum(2 * ((f * k * t * (1 - .03 * np.exp(-t * 60)) + p) % 1) - 1 for k, p in ((1, 0), (1.006, .37), (.994, .71))) for f in fs); a, b_ = filt(x, 120, 1100), filt(x, 120, bright); e = np.minimum(1, t / .018) * np.exp(-t * 1.6); return fade(norm(np.tanh((a * (1 - e) + b_ * e) * .7)) * np.minimum(1, t / .008), .002, .035)
F = lambda n: 55 * 2 ** (n / 12)
b = lambda k: k * B
def K(t, g=1.): put(drums, kick(), t, .95 * g); i = int(t * SR); n = int(.2 * SR); m = min(n, N - i); duck[i:i + m] = np.minimum(duck[i:i + m], np.linspace(.35, 1, n)[:m])
def C(t, g=1.): put(drums, norm(clap()), t, .55 * g)
def H(t, g=.2, p=.15): put(drums, hat(), t, g, p)
def bass(n, k, d, to=None, g=.62): put(low, s808(F(n), d, F(to) if to is not None else None), b(k), g)
def br(k, chord, d=.2, g=.3, bright=3800): put(dry, brass([F(24 + n) for n in chord], d, bright), b(k), g)
Am, Fm, Gm, E7 = (0, 3, 7, 12), (-4, 0, 3, 8), (-2, 2, 5, 10), (-5, -1, 2, 7)
CL = (0, 1.5, 3, 5, 6)  # son clave over two bars of four beats, in half beats: 3-2
def groove(k0, k1, clv=.2, con=.26, hats=.17):
    for h in range(int((k1 - k0) * 2)):
        k = k0 + h * .5; q = int(k * 2) % 16
        if q in (0, 3, 6, 10, 12): put(dry, clave(), b(k), clv, -.35)
        i = int(k * 2) % 8
        for off, f, s, g in ((0, 205, 1, .5), (.25, 0, 0, 0)) if i in (0, 4) else ((0, 215, 1, 1),) if i in (2,) else ((0, 172, 0, 1), (.25, 172, 0, .8)) if i in (3, 7) else ((0, 128, 0, .9),) if i == 6 else ((0, 205, 1, .35),):
            if f: put(dry, conga(f, s), b(k + off), con * g, .3)
        H(b(k), hats if h % 2 == 0 else hats * .65, .2 * (-1) ** h)
        if h % 2: H(b(k + .25), hats * .5, -.3)
# --- 0.0 the water: jets pass low, first hit from frame one
put(sfx, rec('whoosh', 0, 1.1, .16, 1.25), 0, .85, -.4); put(sfx, rec('whoosh', 0, 1.0, .2, 1.45), .16, .7, .5); put(sfx, rec('whoosh', 0, .9, .25, 1.1), .5, .6, -.2); put(sfx, rec('whoosh', 0, .8, .2, 1.6), .82, .6, .5)
put(sfx, rec('swarm', 5, 1.6, onset=False), 0, .2); K(0); put(low, boom(.9), 0, .7); br(0, Am, .34, .34)
bass(0, 0, .62); bass(0, 1.5, .5); bass(3, 3, .36, 0); K(b(1.5)); C(b(2)); K(b(3)); groove(0, 4, .16, .2); br(1.5, Am, .16, .24); br(2.5, Gm, .16, .24); br(3, Am, .2, .26)
put(sfx, rec('launch', 0, .8, .04, 1.35), b(2), .6)
for t0, p in ((.52, -.3), (1.3, .3)): put(sfx, rec('far', 0, 1.1, .02, 1.1), t0, .5, p)
# --- 1.6 sides: a stab each
for k, n, ch in ((4, 0, Am), (6, -4, Fm)): K(b(k)); put(low, boom(.6), b(k), .5); bass(n, k, .7); br(k, ch, .42, .42, 5200); K(b(k + 1.5), .8)
put(sfx, rec('launch', 0, .85, .05, 1.1), b(4), .6, -.2); put(sfx, rec('fpv', 3, .8, onset=False, rate=1.3), b(6), .4, .3); C(b(5)); C(b(7)); groove(4, 8)
for i, f in enumerate((320, 320, 260, 260, 210)): put(drums, timbale(f), b(7 + i * .2), .34, (-.3, .3)[i % 2])
# --- 3.2 build: a building every half beat, each one a real slam
for i in range(8):
    k = 8 + i * .5; put(sfx, rec('hammer', i * 1.6, .32, .004, .72 + .05 * (i % 3)), b(k), .55, (-.4, .4)[i % 2]); put(low, boom(.3), b(k), .34 + .03 * i); put(sfx, rec('clank', 1 + i * 1.7, .25, .004), b(k) + .012, .25, (.3, -.3)[i % 2])
for k in (8, 9.5, 11): K(b(k))
C(b(10)); groove(8, 12, .2, .24); bass(0, 8, .5); bass(0, 9.5, .5); bass(5, 11, .35, 7)
for k, c in ((8, Am), (9, Am), (9.5, Gm), (10.5, Fm), (11, E7), (11.5, E7)): br(k, c, .14, .27)
# --- 4.8 launch
K(b(12)); put(low, boom(1.2), b(12), .7)
for i in range(6): put(sfx, rec('launch', 0, 1.3 - i * .12, .04, 1.0 + .07 * i), b(12) + i * .16, .5, (-.5, .5)[i % 2])
for k in (12, 13.5, 15): K(b(k))
C(b(14)); groove(12, 16, .2, .24); bass(0, 12, .6); bass(-2, 13.5, .55); bass(-4, 15, .38, -5)
for k, c in ((12, Am), (13, Am), (13.5, Gm), (14.5, Gm), (15, Fm), (15.5, E7)): br(k, c, .16, .27)
# --- 6.4 the map: thinner, radio and distant fire
put(sfx, rec('radio', 2, 1.3, onset=False), b(16), .22, -.3)
for i in range(6): put(sfx, rec('far', 0, .7, .02, 1.2 + .08 * i), b(16) + .1 + i * .24, .26, R.uniform(-.7, .7))
for k in (16, 17.5, 19): K(b(k))
C(b(18)); C(b(19.5), .7); groove(16, 20, .24, .3, .2); bass(0, 16, .6); bass(3, 17.5, .5); bass(-5, 19, .38)
for k, c in ((16, Am), (17.5, Am), (18.5, Gm), (19, E7)): br(k, c, .16, .27)
# --- 8.0 the drone: engine up, drums get out of the way, the link dies
e = rec('fpv', 3, 1.5, onset=False); idx = np.cumsum(1.1 + .9 * (np.arange(len(e)) / len(e)) ** 2); src = RAW['fpv'][3 * SR:]; put(sfx, norm(fade(src[idx.astype(int)], .01, .004)), b(20), .75)
K(b(20)); bass(0, 20, 1.3, 7, .5)
for i in range(12): put(sfx, rec('gun1', 0, .12, .003, 1 + .1 * (i % 3)), b(20) + .12 + i * .115, .2, R.uniform(-.8, .8))
for i in range(16): put(drums, hat(.02), b(20) + 1.5 * (i / 16) ** .72, .17, .4 * (-1) ** i)
put(sfx, rec('static', 4, .1, onset=False), b(20) + 1.5, .55)
# --- 9.6 the station
put(sfx, rec('boom2', 0, 1.6, .012), b(24), 1.); put(sfx, rec('deep', 0, 1.6, .02), b(24), .8); put(low, boom(1.5), b(24), .9); K(b(24)); br(24, (0, 7, 12), .5, .36, 5200)
for t0, p in ((.32, -.3), (.65, .4), (.97, -.5)): put(sfx, rec('booms', 3 + t0 * 9, .9, .01, 1.05), b(24) + t0, .55, p)
put(sfx, rec('rubble', 0, 1.1, .1), b(25.5), .4, .2); K(b(25.5)); C(b(26)); K(b(27)); bass(0, 24, .7); bass(0, 25.5, .5); bass(3, 27, .36, 0); groove(25, 28, .16, .2)
for i, f in enumerate((340, 340, 280, 280, 230, 230)): put(drums, timbale(f), b(27 + i / 6), .4, (-.35, .35)[i % 2])
# --- 11.2 the gun: every shot is its own hit, brass on the cuts
G1, G2 = rec('gun1', 0, .13, .003), rec('gun2', 0, .15, .003)
for i in range(48):
    t0 = b(28) + i * .05
    side = b(30) <= t0 < b(32); put(sfx, G1 if i % 2 else G2, t0, (.62 if side else .5) * (.85 + .3 * R.random()), (-.15, .15)[i % 2])
    if i % 2 == 0: put(low, fade(np.sin(2 * np.pi * 62 * T(.05)) * np.exp(-T(.05) * 50)), t0, .3)
for t0, p in ((.18, .3), (.36, -.4), (.52, .5), (.7, -.2), (1.72, .4), (1.86, -.5), (2.02, .2), (2.2, -.3)): put(sfx, rec('booms', (t0 * 7) % 15, .6, .008, 1.2), b(28) + t0, .5, p)
for i in range(7): put(sfx, rec('casings', i * 1.7, .16, .004, 1.1), b(30) + .05 + i * .11, .2, R.uniform(-.6, .6))
put(sfx, rec('whoosh', 0, .7, .2, 1.5), b(32), .6, .4); put(sfx, rec('swarm', 5, 2.3, onset=False), b(28), .16)
for k, c in ((28, Am), (29.5, Gm), (30, Fm), (31.5, Fm), (32, E7), (33, E7), (33.5, E7)): br(k, c, .2, .34, 4600)
for k in (28, 29.5, 30, 31.5, 32, 33): K(b(k))
C(b(29)); C(b(31)); C(b(33)); bass(0, 28, .55); bass(0, 29.5, .2); bass(-4, 30, .55); bass(-4, 31.5, .2); bass(-5, 32, .7); groove(28, 34, .16, .2)
# --- 13.6 nothing: everything stops, one far siren, then the rod
cut, hit = int(b(34) * SR), int(b(36) * SR); g = int(.01 * SR)
for x in (dry, low, drums, sfx): x[cut:] = 0; x[cut - g:cut] *= np.linspace(1, 0, g) if x.ndim == 1 else np.linspace(1, 0, g)[:, None]
put(sfx, rec('siren', 1, .62, onset=False, hi=1300), b(34) + .06, .13, -.2)
put(sfx, rec('boom2', 0, 2.6, .006, .8), b(36), 1.15); put(sfx, rec('deep', 0, 2.4, .01, .8), b(36), 1.); put(low, boom(2.), b(36), 1.); K(b(36)); put(sfx, rec('rubble', 0, 1.6, .1, .85), b(36.7), .4)
# --- 15.2 the name: two slams, full band, stop on the root
for k in (38, 38.5): put(sfx, rec('booms', 3, .9, .008), b(k), .55); put(low, boom(.8), b(k), .7); K(b(k))
for k, c, d in ((38, Am, .17), (38.5, Am, .4), (40, Gm, .16), (40.5, Fm, .16), (41, E7, .16), (41.5, E7, .16), (42, Am, .5)): br(k, c, d, .38, 5200)
for k in (40, 41.5, 42): K(b(k))
C(b(40)); C(b(41)); groove(39, 42, .24, .3, .2); bass(0, 38, .7); bass(-2, 40, .3); bass(-4, 40.5, .3); bass(-5, 41, .36); bass(0, 42, .75); put(low, boom(.7), b(42), .6); put(sfx, rec('booms', 9, 1.2, .008), b(42), .6); put(sfx, rec('boom2', 0, 1.2, .01), b(42), .7)
def room(x, d=.32): ir = norm(filt(noise(d), 300, 6000)) * np.exp(-T(d) * 14); n = N + len(ir); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n)[:N]
wet = np.stack([room(dry[:, 0]), room(dry[:, 1])], 1); wet *= .16 * np.abs(dry).max() / np.abs(wet).max(); wet[cut:hit] *= np.exp(-np.arange(hit - cut) / SR * 26)[:, None]
grit = filt(np.tanh(low * 5), 220, 1500) * duck  # upper growl, so the bass is heard on a phone
hold = np.ones(N); hold[cut:hit] = 0; grit *= hold
m = (dry + wet) * 1.75 * duck[:, None] ** .35 + (low * duck * .5 + grit * .26)[:, None] + drums * .85 + sfx * .95 * duck[:, None] ** .15
m = np.tanh(m * .5); m[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))[:, None]; m = m / np.abs(m).max() * GAIN
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype('<i2').tobytes()); w.close()
r = lambda a, z: 20 * np.log10(np.sqrt((m[int(a * SR):int(z * SR)] ** 2).mean()) + 1e-9)
print('rms dB per half bar', [round(r(i * .8, i * .8 + .8), 1) for i in range(22)], '| breath', round(r(13.75, 14.35), 1))
