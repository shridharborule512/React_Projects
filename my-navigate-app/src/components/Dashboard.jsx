import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Dashboard 📊</h2>
          <p style={styles.subtitle}>Welcome back! Here's your overview.</p>
        </div>
        <button style={styles.logoutBtn} onClick={() => navigate('/login')}>
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsRow}>
        {stats.map((s) => (
          <div style={styles.statCard} key={s.label}>
            <span style={styles.statIcon}>{s.icon}</span>
            <h3 style={{ ...styles.statValue, color: s.color }}>{s.value}</h3>
            <p style={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Recent Activity</h3>
        <div style={styles.activityList}>
          {activity.map((item, i) => (
            <div style={styles.activityItem} key={i}>
              <span style={styles.activityIcon}>{item.icon}</span>
              <div>
                <p style={styles.activityText}>{item.text}</p>
                <p style={styles.activityTime}>{item.time}</p>
              </div>
              <span style={{ ...styles.badge, backgroundColor: item.badgeColor }}>
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Quick Actions</h3>
        <div style={styles.actionsRow}>
          {actions.map((a) => (
            <button
              key={a.label}
              style={{ ...styles.actionBtn, borderColor: a.color, color: a.color }}
              onClick={() => navigate(a.path)}
            >
              {a.icon} {a.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  )
}

const stats = [
  { icon: '👤', label: 'Users',    value: '1,240', color: '#ffd700' },
  { icon: '📦', label: 'Orders',   value: '340',   color: '#4fc3f7' },
  { icon: '💰', label: 'Revenue',  value: '₹82K',  color: '#81c784' },
  { icon: '⭐', label: 'Reviews',  value: '4.8',   color: '#f48fb1' },
]

const activity = [
  { icon: '🔐', text: 'New user logged in',      time: '2 mins ago',  badge: 'Auth',    badgeColor: '#ffd70033' },
  { icon: '📦', text: 'Order #1023 placed',      time: '15 mins ago', badge: 'Order',   badgeColor: '#4fc3f733' },
  { icon: '💬', text: 'New review submitted',    time: '1 hour ago',  badge: 'Review',  badgeColor: '#f48fb133' },
  { icon: '⚙️', text: 'Settings updated',        time: '3 hours ago', badge: 'System',  badgeColor: '#81c78433' },
]

const actions = [
  { icon: '🏠', label: 'Go Home',    path: '/home',  color: '#ffd700' },
  { icon: '🔐', label: 'Login Page', path: '/login', color: '#4fc3f7' },
]

const styles = {
  container: {
    minHeight: '90vh',
    backgroundColor: '#0f0f1a',
    color: '#fff',
    fontFamily: 'sans-serif',
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '2rem',
    color: '#ffd700',
    margin: 0,
  },
  subtitle: {
    color: '#aaa',
    margin: '0.3rem 0 0',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    padding: '0.5rem 1.5rem',
    backgroundColor: 'transparent',
    color: '#f48fb1',
    border: '2px solid #f48fb1',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.9rem',
  },

  // Stats
  statsRow: {
    display: 'flex',
    gap: '1.25rem',
    flexWrap: 'wrap',
    marginBottom: '2.5rem',
  },
  statCard: {
    flex: '1 1 140px',
    backgroundColor: '#1e1e2e',
    border: '1px solid #2e2e4e',
    borderRadius: '8px',
    padding: '1.5rem',
    textAlign: 'center',
  },
  statIcon:  { fontSize: '2rem' },
  statValue: { fontSize: '1.8rem', margin: '0.5rem 0 0.2rem', fontWeight: '700' },
  statLabel: { color: '#aaa', fontSize: '0.8rem', margin: 0 },

  // Activity
  section: { marginBottom: '2.5rem' },
  sectionTitle: {
    fontSize: '1.1rem',
    color: '#ffd700',
    marginBottom: '1rem',
    letterSpacing: '1px',
  },
  activityList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  activityItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    backgroundColor: '#1e1e2e',
    border: '1px solid #2e2e4e',
    borderRadius: '6px',
    padding: '0.9rem 1.2rem',
  },
  activityIcon: { fontSize: '1.4rem' },
  activityText: { margin: 0, fontSize: '0.9rem', color: '#fff' },
  activityTime: { margin: '0.2rem 0 0', fontSize: '0.75rem', color: '#aaa' },
  badge: {
    marginLeft: 'auto',
    padding: '0.2rem 0.7rem',
    borderRadius: '20px',
    fontSize: '0.7rem',
    fontWeight: '600',
    color: '#fff',
    whiteSpace: 'nowrap',
  },

  // Actions
  actionsRow: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  actionBtn: {
    padding: '0.65rem 1.5rem',
    backgroundColor: 'transparent',
    border: '2px solid',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
}

export default Dashboard