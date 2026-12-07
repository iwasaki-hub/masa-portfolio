import { useSyncExternalStore } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { projects } from './data/projects'
import './App.css'

type Theme = 'light' | 'dark' | 'system'

function initialTheme(): Theme {
  const theme = document.documentElement.dataset.theme
  return theme === 'light' || theme === 'dark' ? theme : 'system'
}

function subscribeTheme(callback: () => void) {
  window.addEventListener('masa-theme-change', callback)
  return () => window.removeEventListener('masa-theme-change', callback)
}

function serverTheme(): Theme {
  return 'system'
}

function App() {
  const theme = useSyncExternalStore(subscribeTheme, initialTheme, serverTheme)

  function toggleTheme() {
    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    const next = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    window.dispatchEvent(new Event('masa-theme-change'))
    try { localStorage.setItem('masa-theme', next) } catch { /* Storage may be unavailable. */ }
  }

  function resetTheme() {
    delete document.documentElement.dataset.theme
    window.dispatchEvent(new Event('masa-theme-change'))
    try { localStorage.removeItem('masa-theme') } catch { /* Storage may be unavailable. */ }
  }

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">本文へ移動</a>
      <header className="site-header">
        <a className="wordmark" href="./" aria-label="masa ホーム">masa.</a>
        <nav aria-label="サイトメニュー" className="header-actions">
          <a className="text-link" href="https://github.com/iwasaki-hub">GitHub <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          <button className="theme-button" type="button" onClick={toggleTheme} aria-label="ライト・ダークモードを切り替える">
            <Moon className="moon-icon" size={20} strokeWidth={1.5} aria-hidden="true" />
            <Sun className="sun-icon" size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="intro" aria-labelledby="intro-title">
          <h1 id="intro-title" lang="en">Hello, I'm masa.</h1>
          <p lang="en">Designing and building simple web apps.</p>
          <p>シンプルで使いやすいアプリを開発しています。</p>
        </section>
        <section aria-labelledby="projects-title">
          <h2 id="projects-title" lang="en">Projects</h2>
          <ul className="projects">
            {projects.map(({ name, description, icon: Icon, url }) => (
              <li className="project" key={name}>
                <a className="project-link" href={url} target="_blank" rel="noopener noreferrer">
                  <span className="project-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div className="project-copy">
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                  <span className="sr-only">（新しいタブで開く）</span>
                  <ArrowUpRight className="project-arrow" size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="site-footer">
        <a className="text-link" href="https://github.com/iwasaki-hub">GitHub <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
        <button className="reset-theme" onClick={resetTheme} type="button" disabled={theme === 'system'}>OSのテーマ設定に戻す</button>
        <p className="copyright">© 2026 masa.</p>
      </footer>
    </div>
  )
}

export default App
