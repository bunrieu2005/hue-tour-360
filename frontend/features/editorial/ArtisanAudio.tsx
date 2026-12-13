'use client';

import { useEffect, useRef, useState } from 'react';
import { MicOff, Pause, Play } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import type { Localized, TranscriptLine } from '@/data/editorial/types';
import { getUiCopy, pick, pickedLang } from './i18n';
import s from './EditorialBook.module.css';

interface ArtisanAudioProps {
  src?: string;
  title: Localized;
  spokenLanguage?: 'vi' | 'en';
  transcript?: TranscriptLine[];
  language: Language;
}

const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const r = Math.floor(sec % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
};

export default function ArtisanAudio({ src, title, spokenLanguage = 'vi', transcript = [], language }: ArtisanAudioProps) {
  const ui = getUiCopy(language);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  // Dừng phát khi rời khỏi chương/trang.
  useEffect(() => () => audioRef.current?.pause(), []);

  const activeIndex = transcript.reduce((found, line, i) => (current >= line.time ? i : found), -1);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setFailed(true);
      }
    } else {
      audio.pause();
    }
  };

  const seekTo = async (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrent(time);
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setFailed(true);
      }
    }
  };

  const hasAudio = Boolean(src) && !failed;
  const translated = pickedLang(transcript[0]?.text, language) !== spokenLanguage;
  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <div className="mx-auto w-full max-w-3xl">
      {hasAudio ? (
        <div className="border border-[#D4AA59]/35 bg-[#FFF9EF]/[0.03] p-5 sm:p-7">
          <audio
            ref={audioRef}
            src={src}
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onError={() => setFailed(true)}
          />
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? ui.pause : ui.play}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#D4AA59] text-[#21150F] shadow-[0_0_0_6px_rgba(212,170,89,0.15)] transition hover:bg-[#e2bd72] active:scale-95"
            >
              {playing ? <Pause className="h-6 w-6" aria-hidden /> : <Play className="ml-1 h-6 w-6" aria-hidden />}
            </button>
            <div className="min-w-0 flex-1">
              <p className={`${s.fSerif} text-xl font-semibold leading-tight text-[#FFF9EF] sm:text-2xl`}>{pick(title, language)}</p>
              <p className={`${s.fUi} mt-1 text-[11px] uppercase tracking-[0.2em] text-[#D4AA59]/80`}>
                {spokenLanguage === 'vi' && language !== 'vi' && language !== 'sign' ? (translated ? ui.translated : ui.spokenIn) : ui.transcript}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(current, duration || 0)}
                  onChange={(e) => {
                    const t = Number(e.target.value);
                    if (audioRef.current) audioRef.current.currentTime = t;
                    setCurrent(t);
                  }}
                  disabled={!duration}
                  aria-label={ui.seek}
                  aria-valuetext={`${formatTime(current)} / ${formatTime(duration)}`}
                  className={s.range}
                  style={{ ['--progress' as string]: `${progress}%` }}
                />
                <span className={`${s.fUi} shrink-0 text-[11px] tabular-nums text-[#FFF9EF]/60`}>
                  {formatTime(current)} / {formatTime(duration)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div role="status" className="flex items-start gap-4 border border-dashed border-[#D4AA59]/40 p-6">
          <MicOff className="mt-1 h-5 w-5 shrink-0 text-[#D4AA59]" aria-hidden />
          <div>
            <p className={`${s.fSerif} text-xl font-semibold text-[#FFF9EF]`}>{ui.noRecording}</p>
            <p className={`${s.fUi} mt-1 text-sm text-[#FFF9EF]/60`}>{ui.noRecordingHint}</p>
          </div>
        </div>
      )}

      {transcript.length > 0 && (
        <ol className="mt-10 space-y-1" aria-label={ui.transcript}>
          {transcript.map((line, i) => {
            const active = hasAudio && i === activeIndex;
            const text = pick(line.text, language);
            const content = (
              <>
                <span className={`${s.fUi} mt-2 w-10 shrink-0 text-[11px] tabular-nums tracking-wider text-[#D4AA59]/70`}>{formatTime(line.time)}</span>
                <span
                  lang={pickedLang(line.text, language)}
                  className={`${s.fSerif} text-[1.25rem] leading-snug transition-colors duration-500 sm:text-[1.45rem] ${
                    active ? 'text-[#FFF9EF]' : hasAudio && playing ? 'text-[#FFF9EF]/40' : 'text-[#FFF9EF]/75'
                  }`}
                >
                  {text}
                </span>
              </>
            );
            return (
              <li key={line.time}>
                {hasAudio ? (
                  <button
                    type="button"
                    onClick={() => seekTo(line.time)}
                    aria-current={active ? 'true' : undefined}
                    title={ui.jumpTo}
                    className={`flex w-full gap-4 border-l-2 py-2 pl-4 text-left transition-colors hover:border-[#D4AA59]/60 ${
                      active ? 'border-[#D4AA59]' : 'border-transparent'
                    }`}
                  >
                    {content}
                  </button>
                ) : (
                  <div className="flex gap-4 py-2 pl-4">{content}</div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
