import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function titleFor(path: string) {
  if (path === '/') return 'Dashboard';
  if (path === '/users') return 'Users';
  if (path === '/users/new') return 'Add user';
  if (path.startsWith('/users/')) return 'User details';
  if (path === '/settings') return 'Settings';
  return 'Not found';
}

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">
        ☰
      </button>
      <h1>{titleFor(pathname)}</h1>
      <div className="spacer" />
      <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <div className="avatar">A</div>
    </header>
  );
}
