/** Dashboard: where the learner stands, what to do next, and what they have earned. */
import { BADGES } from '@/engine/badges';
import { dueCards } from '@/engine/srs';
import { unitProgress, useStore } from '@/engine/store';
import type { Manifest, Unit } from '@/engine/types';
import { navigate } from '@/router';
import { Icon, Pip, ProgressRing } from '@/ui/basics';

function Stat({ icon, label, value, tone }: { icon: string; label: string; value: string | number; tone: string }) {
  return (
    <div className="card flex items-center gap-3 p-3 sm:p-4">
      <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: 'var(--surface-2)', color: tone }}><Icon name={icon} size={24} /></span>
      <div><p className="text-sm font-extrabold text-muted">{label}</p><p className="font-display text-2xl leading-none" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>{value}</p></div>
    </div>
  );
}

export function Dashboard({ unit, manifest }: { unit: Unit; manifest: Manifest }) {
  const progress = useStore((s) => s.progress);
  const up = unitProgress(progress, unit.id);
  const doneNodes = unit.journey.filter((n) => up.nodes[n.id]?.done).length;
  const ratio = doneNodes / unit.journey.length;
  const next = unit.journey.find((n) => !up.nodes[n.id]?.done) ?? unit.journey[unit.journey.length - 1];
  const due = dueCards(Object.values(progress.mistakes).filter((c) => c.key.startsWith(unit.id)), Date.now(), 99).length;
  const earned = new Set(progress.badges);
  const fresh = progress.xp === 0 && doneNodes === 0;
  const name = progress.learnerName ? `, ${progress.learnerName}` : '';
  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[1040px] px-4 pb-16 outline-none">
      <header className="py-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[color:var(--primary)]">Dashboard</p>
        <h1 className="mt-1 text-[2rem] sm:text-[2.6rem]" data-testid="dash-title">{fresh ? `Welcome${name}!` : `Welcome back${name}`}</h1>
        <p className="font-semibold text-muted">{fresh ? 'Your progress will appear here after your first lesson.' : 'Here is where you are and what to do next.'}</p>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Your numbers">
        <Stat icon="flame" label="Day streak" value={progress.streak.count} tone="var(--coral)" />
        <Stat icon="star" label="XP" value={progress.xp} tone="#B77F00" />
        <Stat icon="trophy" label="Badges" value={`${earned.size} / ${BADGES.length}`} tone="var(--primary)" />
        <Stat icon="replay" label="To review" value={due} tone="var(--teal)" />
      </section>

      <section className="mt-5 grid items-center gap-4 rounded-[28px] p-5 text-white md:grid-cols-[1fr_auto]" style={{ background: 'linear-gradient(135deg, #14184A 0%, #2B1F7A 60%, #6C4DF4 130%)' }} aria-label="Continue learning">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC83D]">{fresh ? 'Start here' : 'Continue where you left off'}</p>
          <h2 className="mt-1 text-[1.8rem] leading-tight sm:text-[2.2rem]">{unit.title}</h2>
          <p className="mt-1 font-semibold text-[#C9CCF5]">{ratio === 1 ? 'Unit complete. Replay any lesson or review your mistakes.' : `Next: ${next.title}, ${next.subtitle.toLowerCase()}`}</p>
          <button className="btn btn-gold mt-4" onClick={() => navigate(`u/${unit.id}/n/${next.id}`)} data-testid="dash-continue">{fresh ? 'Start the first lesson' : ratio === 1 ? 'Replay' : 'Continue'}</button>
        </div>
        <span className="justify-self-center rounded-full bg-white/10 p-2"><ProgressRing value={ratio} size={112} stroke={10} label="Unit progress"><span className="text-lg text-white">{Math.round(ratio * 100)}%</span></ProgressRing></span>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="card p-5">
          <h2 className="font-display text-2xl">Review your mistakes</h2>
          {due > 0 ? (
            <>
              <p className="mt-1 font-semibold text-muted">{due} question{due === 1 ? '' : 's'} ready to come back. They return until they stick.</p>
              <button className="btn btn-primary mt-4" onClick={() => navigate(`fixit/${unit.id}`)} data-testid="dash-fixit">Start a Fix-it session</button>
            </>
          ) : (
            <div className="mt-3 flex items-center gap-3" data-testid="dash-fixit-empty">
              <Pip mood="cheer" size={64} />
              <p className="font-semibold text-muted">Nothing to review right now. Missed questions will appear here so you can practise them again.</p>
            </div>
          )}
        </div>
        <div className="card p-5">
          <h2 className="font-display text-2xl">Your units</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {manifest.units.map((u) => {
              const p = unitProgress(progress, u.id);
              const d = Object.values(p.nodes).filter((n) => n.done).length;
              return (
                <li key={u.id}>
                  <button className="flex w-full items-center gap-3 rounded-2xl border border-line p-3 text-left hover:bg-[color:var(--surface-2)]" onClick={() => navigate(`u/${u.id}`)}>
                    <span className="flex-1"><span className="block font-extrabold">{u.number >= 900 ? 'Sample unit' : `Unit ${u.number}`} · {u.title}</span><span className="text-sm font-semibold text-muted">{d} of {u.nodes} lessons done</span></span>
                    <Icon name="back" className="rotate-180" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mt-5" aria-labelledby="badges-h">
        <h2 id="badges-h" className="font-display text-2xl">Badges</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BADGES.map((b) => {
            const got = earned.has(b.id);
            return (
              <li key={b.id} className="card flex items-center gap-3 p-3" style={{ opacity: got ? 1 : 0.6 }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl text-2xl" style={{ background: 'var(--surface-2)', filter: got ? 'none' : 'grayscale(1)' }} aria-hidden="true">{b.emoji}</span>
                <span className="min-w-0"><span className="block font-extrabold">{b.name}{got ? '' : ' (locked)'}</span><span className="block text-sm font-semibold text-muted">{b.skill}</span></span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
