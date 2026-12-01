/** App shell: sidebar on desktop and tablet-landscape, bottom tab bar on phones. Wraps the browsing screens only. */
import type { ReactNode } from 'react';
import { dueCards } from '@/engine/srs';
import { useStore } from '@/engine/store';
import type { Route } from '@/router';
import { navigate } from '@/router';
import { Icon, Pip } from '@/ui/basics';

interface Item { id: string; label: string; icon: string; go: () => void; active: (r: Route) => boolean; badge?: number }

export function Shell({ route, unitId, children }: { route: Route; unitId: string; children: ReactNode }) {
  const progress = useStore((s) => s.progress);
  const due = dueCards(Object.values(progress.mistakes), Date.now(), 99).length;
  const items: Item[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'tiles', go: () => navigate('dashboard'), active: (r) => r.name === 'dashboard' },
    { id: 'learn', label: 'Learn', icon: 'book', go: () => navigate(`u/${unitId}`), active: (r) => r.name === 'home' || r.name === 'unit' },
    { id: 'fixit', label: 'Fix-it', icon: 'replay', go: () => navigate(`fixit/${unitId}`), active: (r) => r.name === 'fixit', badge: due },
    { id: 'profile', label: 'Profile', icon: 'user', go: () => navigate('profile'), active: (r) => r.name === 'profile' },
  ];
  const settings = () => window.dispatchEvent(new Event('open-settings'));
  return (
    <div className="lg:pl-64" data-testid="shell">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-[color:var(--surface)] p-4 lg:flex" aria-label="Main">
        <button className="flex items-center gap-2 rounded-xl p-1 text-left" onClick={() => navigate('welcome')} aria-label="About this app">
          <Pip size={40} /><span className="font-display text-xl leading-tight">LearnersCare<br />Grammar</span>
        </button>
        <nav className="mt-6 flex flex-col gap-1" aria-label="Sections">
          {items.map((it) => (
            <button key={it.id} onClick={it.go} aria-current={it.active(route) ? 'page' : undefined} data-testid={`nav-${it.id}`}
              className={`flex min-h-[48px] items-center gap-3 rounded-2xl px-3 font-extrabold ${it.active(route) ? 'bg-primary text-primary-ink' : 'hover:bg-[color:var(--surface-2)]'}`}>
              <Icon name={it.icon} /><span className="flex-1 text-left">{it.label}</span>
              {!!it.badge && <span className="rounded-full bg-gold px-2 text-xs text-[#14184A]">{it.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2">
          <div className="flex gap-2">
            <span className="chip flex-1 justify-center" aria-label={`${progress.streak.count} day streak`}><Icon name="flame" size={16} className="text-[color:var(--coral)]" />{progress.streak.count}</span>
            <span className="chip flex-1 justify-center" aria-label={`${progress.xp} XP`}><Icon name="star" size={16} className="text-[color:#B77F00]" />{progress.xp}</span>
          </div>
          <button className="btn btn-ghost !min-h-[44px]" onClick={settings} data-testid="nav-settings"><Icon name="gear" size={18} />Settings</button>
        </div>
      </aside>

      <div className="pb-24 lg:pb-0">{children}</div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-[color:var(--surface)] pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Sections">
        {items.map((it) => (
          <button key={it.id} onClick={it.go} aria-current={it.active(route) ? 'page' : undefined}
            className={`relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[0.7rem] font-extrabold ${it.active(route) ? 'text-[color:var(--primary)]' : 'text-muted'}`}>
            <Icon name={it.icon} size={22} />{it.label}
            {!!it.badge && <span className="absolute right-[22%] top-1.5 rounded-full bg-gold px-1.5 text-[0.62rem] text-[#14184A]">{it.badge}</span>}
          </button>
        ))}
        <button onClick={settings} className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[0.7rem] font-extrabold text-muted"><Icon name="gear" size={22} />Settings</button>
      </nav>
    </div>
  );
}
