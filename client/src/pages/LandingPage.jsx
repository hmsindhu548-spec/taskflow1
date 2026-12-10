import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

const features = [
  { icon: 'checklist', title: 'One calm task list', text: 'Keep priorities, due dates, and next steps together in one clear place.' },
  { icon: 'calendar', title: 'Know what’s next', text: 'Use deadlines and status at a glance to keep your week moving.' },
  { icon: 'activity', title: 'See your progress', text: 'A simple overview helps turn a long list into steady progress.' },
]

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <Link className="brand" to="/">
          <span className="brand-mark"><Icon name="checklist" /></span>
          <span>TaskFlow</span>
        </Link>
        <nav className="landing-nav" aria-label="Account navigation">
          <Link to="/login">Sign in</Link>
          <Link className="button" to="/register">Get started <Icon name="arrow" /></Link>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-copy">
            <span className="eyebrow">A clearer way to get things done</span>
            <h1>Make space for <span>meaningful work.</span></h1>
            <p>TaskFlow helps you organize your day, keep important work in view, and make progress without the noise.</p>
            <div className="landing-buttons">
              <Link className="button" to="/register">Start organizing <Icon name="arrow" /></Link>
              <Link className="button secondary" to="/login">I already have an account</Link>
            </div>
            <div className="landing-points">
              <span><Icon name="check" /> Priorities made clear</span>
              <span><Icon name="check" /> Your day, at a glance</span>
            </div>
          </div>

          <div className="preview-window" aria-label="Illustration of the TaskFlow dashboard">
            <div className="preview-top">
              <i className="preview-dot" /><i className="preview-dot" /><i className="preview-dot" />
              <span className="preview-title">TaskFlow · My workspace</span>
            </div>
            <div className="preview-body">
              <div className="preview-side" aria-hidden="true">
                <div className="preview-side-mark" />
                <div className="preview-side-line selected" />
                <div className="preview-side-line" />
                <div className="preview-side-line" />
              </div>
              <div className="preview-main" aria-hidden="true">
                <div className="preview-main-title" />
                <div className="preview-stats"><div className="preview-stat" /><div className="preview-stat" /><div className="preview-stat" /></div>
                <div className="preview-task"><span /><i /></div>
                <div className="preview-task"><span /><i /></div>
                <div className="preview-task"><span /><i /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-features">
          <h2>A little more focus, every day</h2>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-icon"><Icon name={feature.icon} /></span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default LandingPage
