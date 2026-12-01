/** Public landing page: what the product is, what it does, and a one-tap live demo. */
import { motion } from 'framer-motion';
import { navigate } from '@/router';
import { Icon, Pip } from '@/ui/basics';

const FEATURES = [
  { icon: 'play', title: 'Narrated, interactive explanations', text: 'Each grammar point is explained as a short scene. Elements appear on the narrator’s cues, with captions and speed control.' },
  { icon: 'tiles', title: 'Six kinds of practice', text: 'Gap-fill, matching, question building, positive or negative, Mistake Hunt and Rapid Review, each with a hint ladder and specific feedback.' },
  { icon: 'mic', title: 'Talk: speak with a partner', text: 'Read aloud, listen and repeat, describe and ask. Word-level clarity feedback, and a Type mode that needs no microphone.' },
  { icon: 'replay', title: 'Mistake bank', text: 'Questions you miss come back after a day, three days and a week, until they stick.' },
  { icon: 'download', title: 'Works offline', text: 'Install it as an app and save a unit for offline study. Progress stays on your device. No account needed.' },
  { icon: 'user', title: 'Made for every learner', text: 'Light, dark and high-contrast themes, text size, an easy-read font, reduced motion and full keyboard control.' },
];
const STEPS = [
  { n: '1', t: 'Explain', d: 'Watch a short narrated scene that shows the rule in a real situation.' },
  { n: '2', t: 'Practise', d: 'Build sentences with colour-coded tiles and get instant, specific feedback.' },
  { n: '3', t: 'Speak', d: 'Say the sentences aloud with a partner character, or type them.' },
  { n: '4', t: 'Complete', d: 'Earn stars, badges and a certificate when the unit is finished.' },
];
const SHOTS = [
  { src: 'landing/map.jpg', alt: 'The unit map: a winding path of lessons with a Continue button', cap: 'A clear path through every unit' },
  { src: 'landing/explain.jpg', alt: 'A narrated grammar explanation scene with captions', cap: 'Narrated, interactive explanations' },
  { src: 'landing/exercise.jpg', alt: 'An exercise showing instant feedback on a correct answer', cap: 'Instant, specific feedback' },
  { src: 'landing/talk.jpg', alt: 'The Talk speaking exercise with clarity feedback', cap: 'Speaking practice with a partner' },
];
const TECH = ['React 18', 'TypeScript', 'Vite', 'PWA · offline', 'No backend', 'No database'];

const enter = (to: string) => () => navigate(to);

export function Landing() {
  return (
    <div className="min-h-[100dvh] bg-[color:var(--bg)] text-[color:var(--ink)]">
      <a href="#features" className="sr-only-live focus:not-sr-only">Skip to features</a>
      <header className="mx-auto flex max-w-[1180px] items-center gap-3 px-5 py-4">
        <Pip size={40} />
        <span className="font-display text-xl">LearnersCare Grammar</span>
        <nav className="ml-auto hidden items-center gap-6 font-extrabold sm:flex" aria-label="Page sections">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#how" className="hover:underline">How it works</a>
          <a href="#screens" className="hover:underline">Screens</a>
        </nav>
        <button className="btn btn-primary !min-h-[44px]" onClick={enter('app')} data-testid="landing-demo-top">Live Demo</button>
      </header>

      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 pb-12 pt-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[color:var(--primary)]">Interactive English grammar</p>
          <h1 className="mt-2 text-[2.6rem] leading-[1.05] sm:text-[3.6rem]" data-testid="landing-title">Learn grammar by building sentences.</h1>
          <p className="mt-4 max-w-[34rem] text-lg font-semibold text-muted">
            A narrated, game-like web app. Every unit goes <b>explain, practise, speak, complete</b>, with colour-coded tiles, instant feedback and speaking practice that works with or without a microphone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={enter('app')} data-testid="landing-demo">Open the Live Demo</button>
            <a className="btn btn-ghost" href="#how">See how it works</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
            <span className="tile" data-role="subject">I</span><span className="tile" data-role="be">am</span><span className="tile" data-role="verb">learning</span>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm font-extrabold" aria-label="Technology">
            {TECH.map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-[28px] border border-line shadow-pop">
          <img src="landing/map.jpg" alt="The unit map of the app" width={1280} height={720} className="block h-auto w-full" fetchPriority="high" />
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-[1180px] px-5 py-10" aria-labelledby="f-h">
        <h2 id="f-h" className="text-3xl sm:text-4xl">Everything a learner needs</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="card p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-ink"><Icon name={f.icon} /></span>
              <h3 className="mt-3 font-display text-xl">{f.title}</h3>
              <p className="mt-1 font-semibold text-muted">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-[1180px] px-5 py-10" aria-labelledby="h-h">
        <h2 id="h-h" className="text-3xl sm:text-4xl">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-display text-xl text-[#14184A]">{s.n}</span>
              <h3 className="mt-3 font-display text-xl">{s.t}</h3>
              <p className="mt-1 font-semibold text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="screens" className="mx-auto max-w-[1180px] px-5 py-10" aria-labelledby="s-h">
        <h2 id="s-h" className="text-3xl sm:text-4xl">See it in action</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {SHOTS.map((s) => (
            <figure key={s.src} className="overflow-hidden rounded-card border border-line bg-[color:var(--surface)] shadow-card">
              <img src={s.src} alt={s.alt} width={1280} height={720} loading="lazy" className="block h-auto w-full" />
              <figcaption className="p-3 font-extrabold">{s.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-10" aria-labelledby="b-h">
        <h2 id="b-h" className="text-3xl sm:text-4xl">Why learners and schools choose it</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 font-semibold">
          {['Learners practise actively, not just read rules', 'Specific feedback for every wrong answer', 'Speaking practice without needing a microphone', 'Private by design: progress is stored only on the device', 'Installable and usable offline', 'Accessible: keyboard, themes, easy-read font, reduced motion'].map((b) => (
            <li key={b} className="flex items-start gap-2 rounded-card border border-line p-3"><Icon name="check" className="mt-0.5 shrink-0 text-[color:var(--good)]" />{b}</li>
          ))}
        </ul>
        <div className="mt-8 rounded-[28px] p-6 text-center text-white sm:p-10" style={{ background: 'linear-gradient(135deg, #14184A 0%, #2B1F7A 60%, #6C4DF4 130%)' }}>
          <h2 className="text-3xl sm:text-4xl">Try the sample unit now</h2>
          <p className="mx-auto mt-2 max-w-[32rem] font-semibold text-[#C9CCF5]">No sign-up. Open the live demo and finish a lesson in a few minutes.</p>
          <button className="btn btn-gold mt-5" onClick={enter('app')} data-testid="landing-demo-bottom">Open the Live Demo</button>
        </div>
      </section>

      <footer className="mx-auto max-w-[1180px] px-5 pb-10 pt-4 text-sm font-semibold text-muted">
        <p>The live demo contains one original sample unit. See LICENSING.md for how licensed course content is added.</p>
      </footer>
    </div>
  );
}
