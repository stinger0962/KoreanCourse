import { BookOpen, Bot, ChartNoAxesCombined, Compass, GraduationCap } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { cn } from '../lib/cn';

const navigation = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/progress', label: 'Progress', icon: ChartNoAxesCombined },
  { to: '/resources', label: 'Resources', icon: BookOpen },
  { to: '/playground', label: 'AI Practice', icon: Bot },
];

export function AppLayout() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-10 border-b border-orange-100 bg-cream/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <NavLink to="/" className="flex items-center gap-3 font-semibold">
            <span className="grid size-10 place-items-center rounded-2xl bg-han text-lg font-bold text-white shadow-soft">한</span>
            <span>
              <span className="block text-lg">KoreanCourse</span>
              <span className="block text-xs font-medium text-slate-500">Daily Korean that compounds</span>
            </span>
          </NavLink>
          <div className="flex flex-wrap gap-2">
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
                    isActive ? 'bg-ink text-white shadow-soft' : 'bg-white/80 text-slate-600 hover:bg-white hover:text-ink',
                  )
                }
              >
                <Icon className="size-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10">
        <Outlet />
      </main>
    </div>
  );
}
