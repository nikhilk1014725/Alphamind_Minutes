// Example cards about AI, bots and thinking machines (videos 02 and 10 and any future AI topic).
// Each card is a picture of what the line says; Bolt the robot appears wherever "AI" is spoken.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Robot} from './robot';
import {Bubble, Cross, DocLines, FONT, Phone, Tick, Txt, Waveform, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};
const wrap = (text: string, n: number) => {
  const out: string[] = []; let cur = '';
  for (const w of text.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

// ---- Interview rehearsal (video 02) ----
const NervousHeart: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const pts = Array.from({length: 40}).map((_, i) => {
    const x = 70 + i * 19; const k = i % 8;
    const y = 520 - (k === 3 ? 90 : k === 4 ? -70 : k === 5 ? 40 : 0);
    return `${i ? 'L' : 'M'}${x} ${y}`;
  }).join(' ');
  return (
    <Card tint="#fff1ee">
      <svg width={900} height={620}>
        <g transform="translate(230 250)">
          <circle r={150} fill="#fff" stroke="#14182a" strokeWidth={14} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-130} x2={0} y2={-116} stroke="#14182a" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-100} stroke="#14182a" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 3})`} />
          <line x1={0} y1={0} x2={0} y2={-70} stroke="#e5484d" strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 0.25 + 120})`} />
        </g>
        <g transform={`translate(560 100) scale(${pop(f, 3)})`}>
          <rect width={260} height={290} rx={22} fill="#fff" stroke="#e5484d" strokeWidth={8} />
          <rect width={260} height={78} rx={22} fill="#e5484d" />
          <Txt x={130} y={56} size={46} fill="#fff" w={900}>KAL</Txt>
          <Txt x={130} y={170} size={50} w={900}>Interview</Txt>
          <Txt x={130} y={236} size={90}>😰</Txt>
        </g>
        <path d={pts} fill="none" stroke="#e5484d" strokeWidth={9} strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 - 900 * p} />
      </svg>
    </Card>
  );
};

const BotPrompt: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const lines = wrap(typed(show.text ?? 'Tum ek sakht interviewer ho.', f, dur), 19);
  return (
    <Card tint="#eef3ff">
      <svg width={900} height={620}>
        <Robot x={190} y={560} s={0.95} mood="stern" />
        <g transform={`translate(330 60) scale(${pop(f, 3)})`}>
          <rect width={540} height={290} rx={30} fill="#fff" stroke="#c9d6f2" strokeWidth={5} />
          <rect width={540} height={64} rx={30} fill="#3b5bdb" />
          <Txt x={30} y={44} size={34} fill="#fff" anchor="start" w={800}>Aap ka prompt</Txt>
          {lines.map((l, i) => <Txt key={i} x={34} y={130 + i * 50} size={40} anchor="start" w={700}>{l}</Txt>)}
          {f % 20 < 10 && <rect x={34 + (lines[lines.length - 1]?.length ?? 0) * 17} y={100 + (lines.length - 1) * 50} width={4} height={40} fill="#3b5bdb" />}
        </g>
        <g transform={`translate(330 400) scale(${pop(f, dur * 0.6)})`}>
          <Bubble x={0} y={0} w={420} h={110} fill="#fff5db" stroke="#ffd400" right>
            <Txt x={30} y={68} size={40} anchor="start">Theek hai. Shuru karein?</Txt>
          </Bubble>
        </g>
      </svg>
    </Card>
  );
};

const BotBriefing: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const items = show.items ?? ['Mera role', 'Company ka naam', 'Meri skills'];
  return (
    <Card tint="#f2fbf6">
      <svg width={900} height={620}>
        <Robot x={190} y={560} s={0.95} mood="calm" talk />
        <g transform={`translate(400 50) scale(${pop(f, 3)})`}>
          <rect width={440} height={520} rx={28} fill="#fff" stroke="#9bd3b0" strokeWidth={6} />
          <rect x={140} y={-18} width={160} height={50} rx={16} fill="#2a9d8f" />
          <Txt x={30} y={110} size={40} anchor="start" w={900}>Pehle batayiye:</Txt>
          {items.map((it, i) => (
            <g key={i} transform={`translate(0 ${170 + i * 110})`}>
              <Tick x={56} y={0} r={26} on={interpolate(p, [i / items.length, (i + 0.6) / items.length], [0, 1], clamp)} />
              <Txt x={100} y={12} size={34} anchor="start">{it}</Txt>
            </g>
          ))}
        </g>
      </svg>
    </Card>
  );
};

const BotQuestions: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const qs = show.items ?? ['Apne baare mein bataiye?', 'Is role mein kyun?', 'Sabse badi kamzori?'];
  return (
    <Card tint="#f3f0ff">
      <svg width={900} height={620}>
        <rect x={0} y={560} width={900} height={60} fill="#d9d2f5" />
        <Robot x={170} y={570} s={0.95} mood="stern" />
        {qs.map((q, i) => (
          <g key={i} transform={`translate(${340 + (i % 2) * 40} ${60 + i * 170}) scale(${pop(f, 6 + i * Math.max(8, dur * 0.18))})`}>
            <Bubble x={0} y={0} w={520} h={110} fill="#fff" stroke="#b8a9f0"><Txt x={30} y={68} size={40} anchor="start" w={700}>{q}</Txt></Bubble>
          </g>
        ))}
      </svg>
    </Card>
  );
};

const BotFeedback: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const [a, b] = show.items ?? ['Mera jawab', 'Sahi jawab'];
  return (
    <Card tint="#ffffff">
      <svg width={900} height={620}>
        <g transform={`translate(40 70) scale(${pop(f, 3)})`}><rect width={380} height={200} rx={28} fill="#ffe3e3" stroke="#e5484d" strokeWidth={6} /><Txt x={190} y={105} size={48} w={900}>{a}</Txt><Cross x={190} y={160} r={26} on={pop(f, 12)} /></g>
        <g transform={`translate(480 70) scale(${pop(f, dur * 0.45)})`}><rect width={380} height={200} rx={28} fill="#dff7e8" stroke="#2a9d8f" strokeWidth={6} /><Txt x={190} y={105} size={48} w={900}>{b}</Txt><Tick x={190} y={160} r={26} on={pop(f, dur * 0.55)} /></g>
        <path d="M430 170 L 470 170" stroke="#14182a" strokeWidth={8} markerEnd="" />
        <Robot x={450} y={590} s={0.8} mood="happy" talk />
      </svg>
    </Card>
  );
};

const VoiceWave: React.FC<P> = ({show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#0f1730">
      <svg width={900} height={620}>
        <g transform={`translate(130 120) scale(${pop(f, 3)})`}>
          <rect x={30} y={0} width={80} height={170} rx={40} fill="#e8eef7" />
          <path d="M0 120 Q 0 220 70 220 Q 140 220 140 120" fill="none" stroke="#e8eef7" strokeWidth={14} strokeLinecap="round" />
          <line x1={70} y1={220} x2={70} y2={290} stroke="#e8eef7" strokeWidth={14} strokeLinecap="round" />
          <line x1={30} y1={290} x2={110} y2={290} stroke="#e8eef7" strokeWidth={14} strokeLinecap="round" />
        </g>
        <Waveform x={330} y={260} w={330} h={230} color="#4de1ff" bars={15} />
        <Robot x={790} y={470} s={0.6} mood="calm" />
        <Txt x={450} y={560} size={52} fill="#ffd400" w={900}>{show.label ?? 'Bolkar practice'}</Txt>
      </svg>
    </Card>
  );
};

const RepsLoop: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eaf7ff">
      <svg width={900} height={620}>
        <g transform={`translate(450 290) rotate(${f * 4})`}>
          <circle r={230} fill="none" stroke="#3b82f6" strokeWidth={16} strokeDasharray="300 90" strokeLinecap="round" />
          <path d="M230 -10 l 28 34 l -56 0 z" fill="#3b82f6" />
        </g>
        <Robot x={450} y={420} s={0.7} mood="happy" />
        <rect x={150} y={555} width={600} height={34} rx={17} fill="#d3e4f8" />
        <rect x={150} y={555} width={600 * p} height={34} rx={17} fill="#2a9d8f" />
        <Txt x={450} y={545} size={34} fill="#14182a" w={800}>Bharosa</Txt>
      </svg>
    </Card>
  );
};

const RehearsalTicks: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#fff8e1">
      <svg width={900} height={620}>
        {Array.from({length: 5}).map((_, i) => (
          <g key={i}><circle cx={110 + i * 170} cy={210} r={52} fill="#fff" stroke="#e0c14a" strokeWidth={8} /><Tick x={110 + i * 170} y={210} r={44} on={interpolate(p, [i / 5, (i + 0.7) / 5], [0, 1], clamp)} /></g>
        ))}
        <Txt x={450} y={380} size={56} w={900}>Kai baar bol chuke</Txt>
        <Robot x={450} y={600} s={0.55} mood="happy" />
      </svg>
    </Card>
  );
};

// ---- Context window (video 10) ----
const BotConfused: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fff1f0">
      <svg width={900} height={620}>
        <Robot x={220} y={580} s={0.95} mood="confused" />
        <g transform={`translate(520 ${40 + (1 - p) * 30})`}>
          <rect width={300} height={560} rx={16} fill="#fff" stroke="#c9d1e0" strokeWidth={5} />
          <DocLines x={26} y={30} w={248} n={18} gap={28} lit={Math.round(p * 6)} litColor="#e5484d" />
        </g>
      </svg>
    </Card>
  );
};

const WindowFrame: React.FC<P> = ({show}) => {
  const f = useCurrentFrame(); const s = pop(f, 3);
  return (
    <Card tint="#eef6ff">
      <svg width={900} height={620}>
        <g transform={`translate(450 280) scale(${s}) translate(-450 -280)`}>
          <rect x={120} y={70} width={660} height={400} rx={22} fill="#fff" stroke="#3b82f6" strokeWidth={14} />
          <rect x={120} y={70} width={660} height={56} rx={22} fill="#3b82f6" />
          <circle cx={160} cy={98} r={9} fill="#fff" /><circle cx={190} cy={98} r={9} fill="#fff" opacity={0.7} /><circle cx={220} cy={98} r={9} fill="#fff" opacity={0.5} />
          <DocLines x={170} y={170} w={560} n={8} gap={34} lit={8} litColor="#7aa7f5" />
        </g>
        <Txt x={450} y={560} size={58} w={900}>{show.label ?? 'Context window'}</Txt>
      </svg>
    </Card>
  );
};

const WindowMeter: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const x0 = 40 + p * 360;
  return (
    <Card tint="#f1faee">
      <svg width={900} height={620}>
        <rect x={40} y={150} width={820} height={300} rx={20} fill="#fff" stroke="#c9d1e0" strokeWidth={5} />
        {Array.from({length: 24}).map((_, i) => {
          const x = 70 + i * 33; const inside = x > x0 && x < x0 + 420;
          return <rect key={i} x={x} y={190} width={20} height={220} rx={8} fill={inside ? '#2a9d8f' : '#d4dbe8'} />;
        })}
        <rect x={x0} y={120} width={440} height={360} rx={22} fill="none" stroke="#3b82f6" strokeWidth={14} />
        <Txt x={450} y={560} size={52} w={900}>Ek baar mein, itna hi</Txt>
      </svg>
    </Card>
  );
};

const BotBrainSlots: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#f4f0ff">
      <svg width={900} height={620}>
        <Robot x={220} y={580} s={0.95} mood="think" />
        <g transform="translate(470 120)">
          <rect width={380} height={330} rx={28} fill="#fff" stroke="#b8a9f0" strokeWidth={6} />
          {Array.from({length: 6}).map((_, i) => {
            const on = interpolate(p, [i / 8, (i + 1) / 8], [0, 1], clamp);
            return <g key={i} transform={`translate(${30 + (i % 3) * 114} ${40 + Math.floor(i / 3) * 140})`}><rect width={96} height={110} rx={16} fill="#efeafc" stroke="#b8a9f0" strokeWidth={4} /><rect x={12} y={12 + (1 - on) * 20} width={72} height={86 * on} rx={10} fill="#7c5cff" opacity={0.85 * on} /></g>;
          })}
        </g>
        <Txt x={660} y={520} size={46} w={900}>Chhoti si memory</Txt>
      </svg>
    </Card>
  );
};

const DocWindow: React.FC<{over: boolean; label: string; dur: number}> = ({over, label, dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const n = over ? 16 : 7;
  return (
    <Card tint={over ? '#fff3ed' : '#effaf3'}>
      <svg width={900} height={620}>
        <rect x={190} y={60} width={520} height={330} rx={20} fill="none" stroke={over ? '#e5484d' : '#2a9d8f'} strokeWidth={12} strokeDasharray={over ? '24 14' : undefined} />
        {Array.from({length: n}).map((_, i) => {
          const y = 90 + i * 34; const inside = y < 360;
          return <rect key={i} x={230} y={y} width={i % 3 === 2 ? 340 : 440} height={13} rx={6} fill={inside ? '#7aa7f5' : '#c9d1e0'} opacity={inside ? 1 : 0.7 * p + 0.2} />;
        })}
        {over && <Txt x={650} y={470} size={90} fill="#e5484d" w={900}>?</Txt>}
        {over ? <Cross x={760} y={110} r={38} on={pop(f, 14)} /> : <Tick x={760} y={110} r={38} on={pop(f, 14)} />}
        <Txt x={450} y={580} size={54} w={900}>{label}</Txt>
      </svg>
    </Card>
  );
};
const DocFits: React.FC<P> = ({dur, show}) => <DocWindow over={false} dur={dur} label={show.label ?? 'Limit ke andar'} />;
const DocOverflow: React.FC<P> = ({dur, show}) => <DocWindow over dur={dur} label={show.label ?? 'Limit se lamba'} />;

const WindowGrow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const sizes = [[200, 150], [340, 250], [560, 380]];
  return (
    <Card tint="#f0f8ff">
      <svg width={900} height={620}>
        {sizes.map(([w, h], i) => (
          <g key={i} transform={`translate(450 300) scale(${pop(f, 4 + i * Math.max(8, dur * 0.2))})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke={['#9bbcf0', '#5f95e8', '#2563eb'][i]} strokeWidth={12} />
          </g>
        ))}
        <Robot x={450} y={520} s={0.42} mood="happy" />
        <Txt x={450} y={590} size={46} w={900}>Limit badh rahi hai</Txt>
      </svg>
    </Card>
  );
};

const DocSplit: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const colors = ['#7aa7f5', '#2a9d8f', '#f4a261'];
  return (
    <Card tint="#ffffff">
      <svg width={900} height={620}>
        {colors.map((c, i) => (
          <g key={i} transform={`translate(${60 + p * i * 0} ${60 + i * 170 + p * i * 14})`}>
            <rect width={340} height={140} rx={16} fill="#fff" stroke={c} strokeWidth={8} />
            <DocLines x={26} y={26} w={288} n={3} gap={34} lit={3} litColor={c} />
            <path d={`M340 70 L ${480 + p * 20} ${70 - i * 60 + 70}`} stroke={c} strokeWidth={8} strokeDasharray="14 10" fill="none" />
          </g>
        ))}
        <Robot x={700} y={470} s={0.8} mood="happy" />
        <Txt x={450} y={600} size={46} w={900}>Hisson mein baantiye</Txt>
      </svg>
    </Card>
  );
};

export const AI_CARDS: Record<string, React.FC<P>> = {
  nervous_heart: NervousHeart, bot_prompt: BotPrompt, bot_briefing: BotBriefing, bot_questions: BotQuestions,
  bot_feedback: BotFeedback, voice_wave: VoiceWave, reps_loop: RepsLoop, rehearsal_ticks: RehearsalTicks,
  bot_confused: BotConfused, window_frame: WindowFrame, window_meter: WindowMeter, bot_brain_slots: BotBrainSlots,
  doc_fits: DocFits, doc_overflow: DocOverflow, window_grow: WindowGrow, doc_split: DocSplit,
};
