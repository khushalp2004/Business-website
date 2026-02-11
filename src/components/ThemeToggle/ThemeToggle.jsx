import './ThemeToggle.css'

function ThemeToggle({ theme, onToggleTheme, compact = false }) {
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'is-dark' : 'is-light'} ${compact ? 'compact' : ''}`}
      onClick={onToggleTheme}
      aria-label={label}
      role="switch"
      aria-checked={isDark}
      title={label}
    >
      <span className="sr-only">{label}</span>
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-icon theme-toggle-icon-sun">
          <img src="./public/icons/sun.png" alt="" height={18} width={18}/>
        </span>
        <span className="theme-toggle-icon theme-toggle-icon-moon">
          <img src="./public/icons/moon.png" alt="" height={18} width={18}/>
        </span>
        <span className="theme-toggle-thumb"></span>
      </span>
    </button>
  )
}

export default ThemeToggle
