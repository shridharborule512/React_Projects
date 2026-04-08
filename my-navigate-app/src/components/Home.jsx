import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>

      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to MyApp 👋</h1>
        <p style={styles.heroSub}>
          A simple and clean app to navigate your way around.
        </p>
        <div style={styles.btnRow}>
          <button style={styles.btnPrimary} onClick={() => navigate('/login')}>
            Get Started
          </button>
          <button style={styles.btnOutline} onClick={() => navigate('/dash')}>
            View Dashboard
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div style={styles.cardRow}>
        {features.map((f) => (
          <div style={styles.card} key={f.title}>
            <span style={styles.cardIcon}>{f.icon}</span>
            <h3 style={styles.cardTitle}>{f.title}</h3>
            <p style={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

const features = [
  { icon: '🔐', title: 'Secure Login',    desc: 'Your data is safe with our authentication system.' },
  { icon: '📊', title: 'Dashboard',       desc: 'Get a full overview of your activity at a glance.'  },
  { icon: '⚡', title: 'Fast Navigation', desc: 'Powered by React Router for instant page switching.' },
]

const styles = {
  container: {
    minHeight: '90vh',
    backgroundColor: '#0f0f1a',
    color: '#fff',
    fontFamily: 'sans-serif',
    padding: '3rem 2rem',
  },
  hero: {
    textAlign: 'center',
    padding: '4rem 1rem 3rem',
  },
  heroTitle: {
    fontSize: '2.8rem',
    marginBottom: '1rem',
    color: '#ffd700',
  },
  heroSub: {
    fontSize: '1.1rem',
    color: '#aaa',
    marginBottom: '2rem',
  },
  btnRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    padding: '0.7rem 2rem',
    backgroundColor: '#ffd700',
    color: '#0f0f1a',
    border: 'none',
    borderRadius: '4px',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  btnOutline: {
    padding: '0.7rem 2rem',
    backgroundColor: 'transparent',
    color: '#ffd700',
    border: '2px solid #ffd700',
    borderRadius: '4px',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  cardRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    flexWrap: 'wrap',
    marginTop: '2rem',
  },
  card: {
    backgroundColor: '#1e1e2e',
    border: '1px solid #2e2e4e',
    borderRadius: '8px',
    padding: '2rem',
    width: '220px',
    textAlign: 'center',
  },
  cardIcon:  { fontSize: '2.5rem' },
  cardTitle: { margin: '0.75rem 0 0.5rem', color: '#ffd700' },
  cardDesc:  { fontSize: '0.88rem', color: '#aaa', lineHeight: '1.6' },
}

export default Home