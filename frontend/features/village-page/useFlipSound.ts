'use client';

/**
 * TIẾNG LẬT TRANG – Web Audio API, cảm giác giấy thật
 *
 * Mỗi lần lật = 3 pha nối liền (tổng ~0,5–0,8 s), không reverb/echo:
 *   1. Nhấc trang : tiếng sột nhỏ, khô (60–100 ms)
 *   2. Trang bay  : tiếng vút mềm, "thở", lên rồi xuống, nhiều âm cao nhẹ (250–400 ms)
 *   3. Trang đáp  : tiếng "phạch" trầm, ngắn, êm (80–150 ms), không click
 *
 * Nguồn âm:
 *   - Nếu khai báo file trong FLIP_SOUND_FILES và tải được → dùng file (mỗi file là một tiếng lật trọn).
 *   - Nếu không → tự tổng hợp 4 biến thể cho mỗi hướng (tiến = bộ A, lùi = bộ B nhẹ và ngắn hơn).
 *
 * Ngẫu nhiên mỗi lần phát: chọn biến thể khác lần trước, playbackRate 0.94–1.06,
 * âm lượng ±15 %, lệch thời điểm bắt đầu 0–30 ms.
 * Hướng: StereoPanner tiến 0.4 → 0.1 (phải vào giữa), lùi −0.4 → −0.1.
 * Lật dồn dập: tối đa 2 tiếng cùng lúc, tiếng cũ nhỏ dần trong 80 ms khi có tiếng mới.
 * Kéo tay (drag): nhấc + bay theo tốc độ kéo; thả tay hoàn tất → tiếng đáp; trang quay lại → tiếng nhẹ.
 *
 * AudioContext chỉ tạo khi người dùng rê chuột vào sổ hoặc mở sổ, resume khi lật. Không phát khi tab ẩn.
 * Lựa chọn bật/tắt lưu ở localStorage (mặc định bật).
 */

import { useCallback, useEffect, useRef, useState } from 'react';

/* ===================== HẰNG SỐ DỄ CHỈNH ===================== */

/** File âm (tuỳ chọn). Để mảng rỗng = dùng tiếng tổng hợp. Nên có 3–4 file mỗi bộ. */
export const FLIP_SOUND_FILES: { forward: string[]; backward: string[] } = {
  forward: [
    // '/assets/audio/page-flip-a1.mp3',
    // '/assets/audio/page-flip-a2.mp3',
    // '/assets/audio/page-flip-a3.mp3',
  ],
  backward: [
    // '/assets/audio/page-flip-b1.mp3',
    // '/assets/audio/page-flip-b2.mp3',
    // '/assets/audio/page-flip-b3.mp3',
  ],
};

export const FLIP_VOLUME = 0.3; // âm lượng chung 0 → 1
const VOLUME_JITTER = 0.15; // ±15 %
const RATE_MIN = 0.94;
const RATE_MAX = 1.06;
const MAX_START_DELAY = 0.03; // 0–30 ms
const FADE_OLD = 0.08; // tiếng cũ nhỏ dần 80 ms
const MAX_VOICES = 2;
const MAX_SECONDS = 0.8; // cắt đuôi file dài hơn
const PAN = { forward: [0.4, 0.1], backward: [-0.4, -0.1] } as const;
const SYNTH_VARIANTS = 4;
const STORAGE_KEY = 'huecraft:book-sound';

export type FlipDir = 1 | -1;

/* ===================== TỔNG HỢP TIẾNG GIẤY ===================== */

type Phases = { lift: AudioBuffer; whoosh: AudioBuffer; land: AudioBuffer; full: AudioBuffer };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Bộ lọc biquad (RBJ cookbook), chạy từng mẫu – dùng để tạo âm offline. */
class Biquad {
  private b0 = 1; private b1 = 0; private b2 = 0; private a1 = 0; private a2 = 0;
  private x1 = 0; private x2 = 0; private y1 = 0; private y2 = 0;
  constructor(private type: 'lowpass' | 'highpass' | 'bandpass', private sr: number) {}
  set(freq: number, q: number) {
    const w = (2 * Math.PI * Math.min(freq, this.sr * 0.45)) / this.sr;
    const cos = Math.cos(w);
    const alpha = Math.sin(w) / (2 * q);
    let b0: number, b1: number, b2: number;
    if (this.type === 'lowpass') {
      b0 = (1 - cos) / 2; b1 = 1 - cos; b2 = (1 - cos) / 2;
    } else if (this.type === 'highpass') {
      b0 = (1 + cos) / 2; b1 = -(1 + cos); b2 = (1 + cos) / 2;
    } else {
      b0 = alpha; b1 = 0; b2 = -alpha;
    }
    const a0 = 1 + alpha;
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0;
    this.a1 = (-2 * cos) / a0; this.a2 = (1 - alpha) / a0;
    return this;
  }
  run(x: number) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}

function normalize(d: Float32Array, peak: number) {
  let m = 0;
  for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i]));
  if (m > 0) for (let i = 0; i < d.length; i++) d[i] *= peak / m;
  // vào/ra 3 ms để tuyệt đối không có tiếng click
  const edge = Math.min(d.length >> 2, 132);
  for (let i = 0; i < edge; i++) {
    const g = i / edge;
    d[i] *= g;
    d[d.length - 1 - i] *= g;
  }
  return d;
}

/** Pha 1 – nhấc trang: sột khô, nhỏ, nhiều hạt cao tần. */
function synthLift(sr: number, dur: number, soft: number) {
  const n = Math.floor(sr * dur);
  const d = new Float32Array(n);
  const hp = new Biquad('highpass', sr).set(rand(2600, 3400), 0.7);
  const bp = new Biquad('bandpass', sr).set(rand(4200, 5600), 1.4);
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const env = Math.min(1, t * 18) * Math.pow(1 - t, 1.6);
    // hạt li ti (giấy cọ vào ngón tay) – thưa, đã lọc nên không thành click
    const grain = Math.random() < 0.012 ? rand(-1, 1) * 3 : 0;
    const x = Math.random() * 2 - 1 + grain;
    d[i] = (hp.run(x) * 0.6 + bp.run(x) * 0.8) * env;
  }
  return normalize(d, 0.32 * soft);
}

/** Pha 2 – trang bay: vút mềm, "thở", tâm lọc quét lên rồi xuống, rung nhẹ. */
function synthWhoosh(sr: number, dur: number, soft: number, low: boolean) {
  const n = Math.floor(sr * dur);
  const d = new Float32Array(n);
  const bp = new Biquad('bandpass', sr);
  const air = new Biquad('highpass', sr).set(6500, 0.7);
  const f0 = low ? rand(900, 1200) : rand(1100, 1500);
  const f1 = low ? rand(2600, 3200) : rand(3200, 4200);
  const peakAt = rand(0.4, 0.55);
  let flutter = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    if (i % 32 === 0) {
      const sweep = Math.sin(Math.PI * Math.min(1, t / (2 * peakAt)));
      bp.set(f0 + (f1 - f0) * sweep, 0.55);
    }
    // rung chậm, mượt (giấy "thở")
    flutter += (rand(-1, 1) - flutter) * 0.0025;
    const rise = t < peakAt ? t / peakAt : (1 - t) / (1 - peakAt);
    const env = Math.pow(Math.sin((Math.PI / 2) * Math.max(0, rise)), 1.5) * (1 + flutter * 0.9);
    const x = Math.random() * 2 - 1;
    d[i] = (bp.run(x) + air.run(x) * 0.18) * env;
  }
  return normalize(d, 0.55 * soft);
}

/** Pha 3 – trang đáp: "phạch" trầm, ngắn, êm. */
function synthLand(sr: number, dur: number, soft: number) {
  const n = Math.floor(sr * dur);
  const d = new Float32Array(n);
  const lp = new Biquad('lowpass', sr).set(rand(650, 900), 0.7);
  const body = new Biquad('lowpass', sr).set(rand(180, 260), 0.8);
  const thumpHz = rand(95, 135);
  const tau = dur / 4.5;
  for (let i = 0; i < n; i++) {
    const tt = i / sr;
    const env = Math.min(1, tt / 0.003) * Math.exp(-tt / tau);
    const x = Math.random() * 2 - 1;
    const thump = Math.sin(2 * Math.PI * thumpHz * tt) * Math.exp(-tt / 0.028) * 0.35;
    d[i] = (lp.run(x) * 0.7 + body.run(x) * 1.6) * env + thump * Math.min(1, tt / 0.003);
  }
  return normalize(d, 0.75 * soft);
}

function toBuffer(ctx: BaseAudioContext, data: Float32Array) {
  const b = ctx.createBuffer(1, data.length, ctx.sampleRate);
  b.getChannelData(0).set(data);
  return b;
}

/** Một biến thể trọn vẹn. Lùi (backward) nhẹ và ngắn hơn ~15 %. */
function synthVariant(ctx: BaseAudioContext, backward: boolean): Phases {
  const sr = ctx.sampleRate;
  const k = backward ? 0.85 : 1;
  const soft = backward ? 0.82 : 1;
  const lift = synthLift(sr, rand(0.07, 0.1) * k, soft);
  const whoosh = synthWhoosh(sr, rand(0.34, 0.4) * k, soft, backward);
  const land = synthLand(sr, rand(0.1, 0.15) * k, soft);

  // ghép: bay bắt đầu khi nhấc được ~85 %, đáp chồng nhẹ vào đuôi tiếng bay
  // → tiến ≈ 0,48–0,62 s · lùi ≈ 0,41–0,53 s
  const wStart = Math.floor(lift.length * 0.85);
  const lStart = wStart + Math.floor(whoosh.length * 0.95);
  const full = new Float32Array(lStart + land.length);
  full.set(lift, 0);
  for (let i = 0; i < whoosh.length; i++) full[wStart + i] += whoosh[i];
  for (let i = 0; i < land.length; i++) full[lStart + i] += land[i];

  return {
    lift: toBuffer(ctx, lift),
    whoosh: toBuffer(ctx, whoosh),
    land: toBuffer(ctx, land),
    full: toBuffer(ctx, full),
  };
}

/* ===================== HOOK ===================== */

type Voice = { src: AudioBufferSourceNode; gain: GainNode };

export interface DragHandle {
  /** progress 0–1, speed ~ tốc độ kéo (1 = bình thường) */
  update: (progress: number, speed: number) => void;
  /** completed = trang lật xong; false = trang quay lại */
  end: (completed: boolean) => void;
}

export function useFlipSound(preload: boolean) {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const synthRef = useRef<{ forward: Phases[]; backward: Phases[] } | null>(null);
  const rawRef = useRef<{ forward: ArrayBuffer[]; backward: ArrayBuffer[] }>({ forward: [], backward: [] });
  const filesRef = useRef<{ forward: AudioBuffer[]; backward: AudioBuffer[] }>({ forward: [], backward: [] });
  const decodedRef = useRef(false);
  const lastPick = useRef<{ forward: number; backward: number }>({ forward: -1, backward: -1 });
  const voices = useRef<Voice[]>([]);

  /* ---------- bật/tắt ---------- */
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === '0') {
        enabledRef.current = false;
        setEnabled(false);
      }
    } catch {
      /* localStorage bị chặn */
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      /* bỏ qua */
    }
  }, []);

  /* ---------- nạp trước file khi sách vào khung nhìn ---------- */
  useEffect(() => {
    if (!preload) return;
    (['forward', 'backward'] as const).forEach((dir) => {
      FLIP_SOUND_FILES[dir].forEach((url) => {
        fetch(url)
          .then((r) => (r.ok ? r.arrayBuffer() : null))
          .then((b) => {
            if (b) rawRef.current[dir].push(b);
          })
          .catch(() => undefined);
      });
    });
  }, [preload]);

  /* ---------- tổng hợp sẵn tiếng giấy lúc rảnh, mỗi lượt một biến thể ----------
     (làm một lần ngay khi lật sẽ chặn giao diện ~100 ms, trang bị khựng) */
  useEffect(() => {
    if (!preload || !enabled) return;
    const offline = new OfflineAudioContext(1, 1, 44100);
    let timer = 0;
    const step = () => {
      const pool = (synthRef.current ??= { forward: [], backward: [] });
      const dir = pool.forward.length <= pool.backward.length ? 'forward' : 'backward';
      if (pool[dir].length >= SYNTH_VARIANTS) return;
      pool[dir].push(synthVariant(offline, dir === 'backward'));
      timer = window.setTimeout(step, 60);
    };
    timer = window.setTimeout(step, 200);
    return () => window.clearTimeout(timer);
  }, [preload, enabled]);

  useEffect(
    () => () => {
      void ctxRef.current?.close().catch(() => undefined);
    },
    []
  );

  /* ---------- AudioContext (chỉ trong thao tác người dùng) ---------- */
  const getCtx = useCallback((): AudioContext | null => {
    if (!enabledRef.current || document.hidden) return null;
    const Ctor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = ctxRef.current ?? (ctxRef.current = new Ctor());
    if (ctx.state === 'suspended') void ctx.resume();

    // thường đã có sẵn; bấm quá nhanh thì chỉ tạo đủ một tiếng mỗi hướng
    const pool = (synthRef.current ??= { forward: [], backward: [] });
    if (!pool.forward.length) pool.forward.push(synthVariant(ctx, false));
    if (!pool.backward.length) pool.backward.push(synthVariant(ctx, true));
    // giải mã file (nếu có) một lần, chạy nền
    if (!decodedRef.current && (rawRef.current.forward.length || rawRef.current.backward.length)) {
      decodedRef.current = true;
      (['forward', 'backward'] as const).forEach((dir) => {
        rawRef.current[dir].forEach((raw) => {
          ctx
            .decodeAudioData(raw.slice(0))
            .then((b) => filesRef.current[dir].push(b))
            .catch(() => undefined);
        });
      });
    }
    return ctx;
  }, []);

  /** Chọn chỉ số ngẫu nhiên, không trùng lần ngay trước. */
  const pickIndex = (dir: 'forward' | 'backward', count: number) => {
    if (count <= 1) return 0;
    let i = Math.floor(Math.random() * (count - 1));
    if (i >= lastPick.current[dir]) i += 1;
    lastPick.current[dir] = i;
    return i;
  };

  /** Tiếng cũ nhỏ dần 80 ms; giữ tối đa MAX_VOICES tiếng. */
  const duckOld = (ctx: AudioContext) => {
    const now = ctx.currentTime;
    for (const v of voices.current) {
      try {
        v.gain.gain.cancelScheduledValues(now);
        v.gain.gain.setValueAtTime(v.gain.gain.value, now);
        v.gain.gain.linearRampToValueAtTime(0, now + FADE_OLD);
        v.src.stop(now + FADE_OLD + 0.01);
      } catch {
        /* đã dừng */
      }
    }
    voices.current = voices.current.slice(-(MAX_VOICES - 1));
  };

  /** Phát một buffer với đủ ngẫu nhiên + pan theo hướng. */
  const voice = useCallback(
    (
      ctx: AudioContext,
      buffer: AudioBuffer,
      dir: 'forward' | 'backward',
      opts: { gain?: number; rate?: number; delay?: number; duck?: boolean; maxSeconds?: number } = {}
    ) => {
      if (opts.duck !== false) duckOld(ctx);
      const rate = (opts.rate ?? 1) * rand(RATE_MIN, RATE_MAX);
      const start = ctx.currentTime + (opts.delay ?? rand(0, MAX_START_DELAY));
      const length = Math.min(buffer.duration, opts.maxSeconds ?? MAX_SECONDS);
      const dur = length / rate;

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;

      const gain = ctx.createGain();
      const level = FLIP_VOLUME * (opts.gain ?? 1) * rand(1 - VOLUME_JITTER, 1 + VOLUME_JITTER);
      gain.gain.setValueAtTime(level, start);
      // cắt đuôi êm nếu file dài hơn giới hạn
      if (buffer.duration > length) {
        gain.gain.setValueAtTime(level, start + dur - 0.04);
        gain.gain.linearRampToValueAtTime(0, start + dur);
      }

      let node: AudioNode = src;
      if (typeof ctx.createStereoPanner === 'function') {
        const pan = ctx.createStereoPanner();
        const [p0, p1] = PAN[dir];
        pan.pan.setValueAtTime(p0, start);
        pan.pan.linearRampToValueAtTime(p1, start + dur);
        src.connect(pan);
        node = pan;
      }
      node.connect(gain);
      gain.connect(ctx.destination);
      src.start(start, 0, length);

      const v = { src, gain };
      voices.current.push(v);
      src.onended = () => {
        voices.current = voices.current.filter((x) => x !== v);
      };
    },
    []
  );

  /** Lật bằng nút/phím/vuốt: phát trọn tiếng. */
  const play = useCallback(
    (direction: FlipDir = 1) => {
      try {
        const ctx = getCtx();
        if (!ctx || !synthRef.current) return;
        const dir = direction === 1 ? 'forward' : 'backward';
        const files = filesRef.current[dir];
        const buffer = files.length
          ? files[pickIndex(dir, files.length)]
          : synthRef.current[dir][pickIndex(dir, synthRef.current[dir].length)].full;
        voice(ctx, buffer, dir);
      } catch {
        /* âm thanh là phụ: không bao giờ làm hỏng việc lật trang */
      }
    },
    [getCtx, voice]
  );

  /** Kéo mép trang bằng tay: nhấc ngay, bay theo tốc độ kéo, đáp khi thả và hoàn tất. */
  const startDrag = useCallback(
    (direction: FlipDir = 1): DragHandle => {
      const noop: DragHandle = { update: () => undefined, end: () => undefined };
      try {
        const ctx = getCtx();
        if (!ctx || !synthRef.current) return noop;
        const dir = direction === 1 ? 'forward' : 'backward';
        const set = synthRef.current[dir][pickIndex(dir, synthRef.current[dir].length)];
        voice(ctx, set.lift, dir, { delay: 0 });
        let whooshed = false;
        return {
          update(progress, speed) {
            if (whooshed || progress < 0.12) return;
            whooshed = true;
            const s = Math.max(0.5, Math.min(1.6, speed));
            voice(ctx, set.whoosh, dir, { delay: 0, duck: false, rate: 0.85 + s * 0.15, gain: 0.6 + s * 0.3 });
          },
          end(completed) {
            if (completed) voice(ctx, set.land, dir, { delay: 0, duck: false });
            // trang quay lại: chỉ một tiếng nhẹ hơn
            else voice(ctx, set.lift, dir === 'forward' ? 'backward' : 'forward', { delay: 0, duck: false, gain: 0.45 });
          },
        };
      } catch {
        return noop;
      }
    },
    [getCtx, voice]
  );

  /** Chuẩn bị AudioContext trước lần lật đầu (rê chuột vào sổ / vừa mở sổ); lần lật sẽ resume. */
  const prime = useCallback(() => void getCtx(), [getCtx]);

  return { enabled, toggle, prime, play, startDrag };
}
