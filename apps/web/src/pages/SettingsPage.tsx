import { useTheme } from '../context/ThemeContext';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="card narrow">
      <h2>Appearance</h2>
      <div className="actions">
        <button className={theme === 'light' ? '' : 'ghost'} onClick={() => setTheme('light')}>
          Light
        </button>
        <button className={theme === 'dark' ? '' : 'ghost'} onClick={() => setTheme('dark')}>
          Dark
        </button>
      </div>

      <h2>API</h2>
      <p className="muted">
        Requests go to <code>/api/*</code>, which Vite forwards to the gateway on port 3000.
      </p>
    </div>
  );
}
