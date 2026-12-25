import useTheme from '../hooks/useTheme.js';

const icon = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  'aria-hidden': true,
};

export default function ThemeToggle() {
  const [light, toggle] = useTheme();
  return (
    <button
      type="button"
      className="theme-toggle grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:text-ember"
      aria-pressed={light}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title="Switch theme"
      onClick={toggle}
    >
      <svg {...icon} className="ic-sun h-5 w-5">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg {...icon} className="ic-moon h-5 w-5" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" />
      </svg>
    </button>
  );
}
